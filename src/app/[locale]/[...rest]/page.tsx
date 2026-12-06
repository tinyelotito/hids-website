import { notFound } from "next/navigation";

// Unknown addresses can't be prerendered, so this route may render on request.
export const instant = false;

// Any unknown address inside /en or /tr shows the translated 404 page.
export default function CatchAll() {
  notFound();
}
