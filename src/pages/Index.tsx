/**
 * Hello World App
 * 
 * A minimal interactive greeting app demonstrating:
 * - Controlled input (React manages the textbox value)
 * - Conditional rendering (greeting changes based on input)
 * - Edge case handling (empty input resets to default greeting)
 * 
 * Part of the ai_education_lab repository, created collaboratively
 * with Lovable and programmers to demonstrate the Lovable → GitHub → manual edit loop.
 */

import { useState } from "react";

const Index = () => {
  // State to track what name is currently displayed in the greeting
  const [greeting, setGreeting] = useState("World");
  // State to track what the user is typing (controlled input)
  const [inputValue, setInputValue] = useState("");

  /**
   * WHY: We handle the empty-input edge case here rather than disabling
   * the button, so the user can intentionally reset the greeting back
   * to "Hello, World!!" by submitting an empty textbox.
   */
  const handleSubmit = () => {
    if (inputValue.trim() === "") {
      // Edge case: empty input resets greeting to default
      setGreeting("World");
    } else {
      setGreeting(inputValue.trim());
    }
  };

  /**
   * WHY: We listen for Enter key so the form feels natural —
   * users expect to press Enter to submit, not just click a button.
   */
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      handleSubmit();
    }
  };

  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-8 bg-background p-4">
      {/* The dynamic greeting — updates when the user submits a name */}
      <h1 className="text-4xl font-bold text-foreground">
        Hello, {greeting}!!
      </h1>

      <div className="flex gap-3">
        {/* Controlled input: React state always reflects what's in the textbox */}
        <input
          type="text"
          placeholder="Enter a name, e.g. AI Enthusiast"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyDown={handleKeyDown}
          className="rounded-md border border-border bg-background px-4 py-2 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
        />

        {/* Submit button triggers the greeting update */}
        <button
          onClick={handleSubmit}
          className="rounded-md bg-primary px-6 py-2 font-medium text-primary-foreground hover:opacity-90 transition-opacity"
        >
          Submit
        </button>
      </div>
    </div>
  );
};

export default Index;
