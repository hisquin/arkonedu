import { act, cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { EnquiryForm } from "@/components/site/EnquiryForm";

const { insert, from } = vi.hoisted(() => ({ insert: vi.fn(), from: vi.fn() }));
vi.mock("@/integrations/supabase/client", () => ({ supabase: { from } }));

type InsertResult = { error: { code: string; message?: string } | null };

// The form calls .abortSignal() on the Supabase query builder.
function chain(result: InsertResult | Promise<InsertResult>) {
  return { abortSignal: () => Promise.resolve(result) };
}

function fill() {
  fireEvent.change(screen.getByLabelText(/Full name/), { target: { value: "Arkon QA" } });
  fireEvent.change(screen.getByLabelText(/^Email/), { target: { value: "arkon-qa@example.com" } });
  fireEvent.click(screen.getByRole("checkbox", { name: /privacy policy/i }));
}

beforeEach(() => {
  insert.mockReset();
  from.mockReset();
  from.mockReturnValue({ insert });
  localStorage.clear();
});
afterEach(cleanup);

describe("Enquiry submission", () => {
  it("saves a chosen course with trimmed identity fields", async () => {
    insert.mockImplementation(() => chain({ error: null }));
    const { container } = render(<EnquiryForm kind="interest" defaultTrack="product-design" />);
    fill();
    fireEvent.submit(container.querySelector("form") as HTMLFormElement);
    await waitFor(() => expect(insert).toHaveBeenCalledTimes(1));
    expect(from).toHaveBeenCalledWith("enquiries");
    expect(insert.mock.calls[0]![0]).toMatchObject({ kind: "interest", full_name: "Arkon QA", email: "arkon-qa@example.com", track: "product-design" });
  });

  it("does not save invalid required information", () => {
    const { container } = render(<EnquiryForm kind="interest" />);
    fireEvent.submit(container.querySelector("form") as HTMLFormElement);
    expect(insert).not.toHaveBeenCalled();
    expect(document.activeElement).toBe(screen.getByLabelText(/Full name/));
  });

  it("requires privacy consent", () => {
    const { container } = render(<EnquiryForm kind="interest" defaultTrack="product-design" />);
    fireEvent.change(screen.getByLabelText(/Full name/), { target: { value: "Arkon QA" } });
    fireEvent.change(screen.getByLabelText(/^Email/), { target: { value: "arkon-qa@example.com" } });
    fireEvent.submit(container.querySelector("form") as HTMLFormElement);
    expect(insert).not.toHaveBeenCalled();
    expect(document.activeElement).toBe(screen.getByRole("checkbox", { name: /privacy policy/i }));
  });

  it("does not save when the hidden bot field is filled", () => {
    const { container } = render(<EnquiryForm kind="interest" defaultTrack="product-design" />);
    fill();
    fireEvent.change(container.querySelector("#hp_website") as HTMLInputElement, { target: { value: "spam.example" } });
    fireEvent.submit(container.querySelector("form") as HTMLFormElement);
    expect(insert).not.toHaveBeenCalled();
  });

  it("blocks more than five sends from one browser in an hour", () => {
    localStorage.setItem("arkon-enquiry-attempts", JSON.stringify(Array.from({ length: 5 }, () => Date.now())));
    const { container } = render(<EnquiryForm kind="interest" defaultTrack="product-design" />);
    fill();
    fireEvent.submit(container.querySelector("form") as HTMLFormElement);
    expect(insert).not.toHaveBeenCalled();
    expect(screen.getByRole("alert")).toHaveTextContent(/too many submissions/i);
  });

  it("allows only one request while a submission is in flight", async () => {
    let resolve: ((value: InsertResult) => void) | undefined;
    insert.mockImplementation(() => ({ abortSignal: () => new Promise<InsertResult>((done) => { resolve = done; }) }));
    const { container } = render(<EnquiryForm kind="interest" defaultTrack="product-design" />);
    fill();
    const form = container.querySelector("form") as HTMLFormElement;
    fireEvent.submit(form);
    fireEvent.submit(form);
    expect(insert).toHaveBeenCalledTimes(1);
    await act(async () => { resolve?.({ error: null }); });
  });

  it("retries an uncertain submission using the same request ID", async () => {
    insert
      .mockImplementationOnce(() => chain({ error: { code: "network_error" } }))
      .mockImplementationOnce(() => chain({ error: null }));
    const { container } = render(<EnquiryForm kind="interest" defaultTrack="product-development" />);
    fill();
    fireEvent.submit(container.querySelector("form") as HTMLFormElement);
    await screen.findByRole("alert");
    fireEvent.submit(container.querySelector("form") as HTMLFormElement);
    await waitFor(() => expect(insert).toHaveBeenCalledTimes(2));
    expect(insert.mock.calls[0]![0].id).toEqual(expect.any(String));
    expect(insert.mock.calls[1]![0].id).toBe(insert.mock.calls[0]![0].id);
  });

  it("recovers from an interrupted connection without losing the input", async () => {
    insert.mockImplementationOnce(() => ({ abortSignal: () => Promise.reject(new Error("connection interrupted")) }));
    const { container } = render(<EnquiryForm kind="contact" />);
    fill();
    fireEvent.change(screen.getByLabelText(/^Message/), { target: { value: "A course question" } });
    fireEvent.submit(container.querySelector("form") as HTMLFormElement);
    await screen.findByRole("alert");
    expect(screen.getByLabelText(/^Email/)).toHaveValue("arkon-qa@example.com");
    expect(screen.getByRole("button", { name: /Send message/ })).toBeEnabled();
  });

  it("unlocks the form and explains a timeout", async () => {
    insert.mockImplementationOnce(() => ({
      abortSignal: () => Promise.reject(new DOMException("The operation timed out.", "TimeoutError")),
    }));
    const { container } = render(<EnquiryForm kind="contact" />);
    fill();
    fireEvent.change(screen.getByLabelText(/^Message/), { target: { value: "A course question" } });
    fireEvent.submit(container.querySelector("form") as HTMLFormElement);
    await screen.findByText(/timed out/i);
    expect(screen.getByRole("button", { name: /Send message/ })).toBeEnabled();
  });
});
