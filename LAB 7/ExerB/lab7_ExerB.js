// =========================================================
// KampusFit Interactive Script (lab7_ExerB.js)
// Handles form completion progress bar, form submission,
// and coach contact toggle.
// =========================================================

document.addEventListener("DOMContentLoaded", () => {
  // -------------------------------------------------------
  // 1. DOM ELEMENT REFERENCES
  // -------------------------------------------------------
  const fullNameInput = document.getElementById("fullName");
  const emailInput = document.getElementById("email");
  const phoneInput = document.getElementById("phone");
  const activitySelect = document.getElementById("activity");

  const progressFill = document.getElementById("progressFill");
  const progressText = document.getElementById("progressText");
  const progressTrack = document.getElementById("progressTrack");
  const progressMessage = document.getElementById("progressMessage");

  const joinForm = document.getElementById("joinForm");
  const formFeedback = document.getElementById("formFeedback");

  const contactCoachBtn = document.getElementById("contactCoachBtn");
  const coachContactNote = document.getElementById("coachContactNote");

  // Store all 4 required form fields in an array (25% each)
  const requiredFields = [fullNameInput, emailInput, phoneInput, activitySelect];

  // -------------------------------------------------------
  // 2. PROGRESS BAR UPDATE FUNCTION
  // Increases by 25% for each filled field, decreases when
  // cleared, and displays "Ready to submit!" at 100%.
  // -------------------------------------------------------
  function updateProgressBar() {
    let filledCount = 0;

    requiredFields.forEach((field) => {
      if (field.value.trim() !== "") {
        filledCount += 1;
      }
    });

    const percentage = filledCount * 25;

    // Update bar width, ARIA value, and visible percentage text
    progressFill.style.width = percentage + "%";
    progressText.textContent = percentage + "%";
    progressTrack.setAttribute("aria-valuenow", String(percentage));

    // Display "Ready to submit!" when all 4 fields are completed (100%)
    if (percentage === 100) {
      progressMessage.textContent = "Ready to submit!";
      progressMessage.classList.add("ready");
    } else {
      const remaining = 4 - filledCount;
      progressMessage.textContent =
        remaining === 1
          ? "1 more field left to complete."
          : `${remaining} fields left to complete.`;
      progressMessage.classList.remove("ready");
    }
  }

  // Attach real-time input and change listeners to each field
  requiredFields.forEach((field) => {
    field.addEventListener("input", updateProgressBar);
    field.addEventListener("change", updateProgressBar);
  });

  // -------------------------------------------------------
  // 3. SIGN-UP FORM SUBMISSION HANDLER
  // Validates required fields and shows an in-page confirmation.
  // -------------------------------------------------------
  joinForm.addEventListener("submit", (event) => {
    event.preventDefault();

    if (!joinForm.checkValidity()) {
      joinForm.reportValidity();
      formFeedback.hidden = false;
      formFeedback.classList.add("error");
      formFeedback.textContent = "Please complete all required fields before submitting.";
      return;
    }

    const memberName = fullNameInput.value.trim();
    const chosenActivity = activitySelect.value;

    formFeedback.hidden = false;
    formFeedback.classList.remove("error");
    formFeedback.textContent = `Welcome to KampusFit, ${memberName}! Your registration for ${chosenActivity} has been received.`;

    // Reset form and progress bar after successful registration
    joinForm.reset();
    updateProgressBar();
  });

  // -------------------------------------------------------
  // 4. COACH CONTACT BUTTON HANDLER
  // Toggles the coach contact details card below the button.
  // -------------------------------------------------------
  if (contactCoachBtn && coachContactNote) {
    contactCoachBtn.addEventListener("click", () => {
      const isHidden = coachContactNote.hasAttribute("hidden");
      if (isHidden) {
        coachContactNote.removeAttribute("hidden");
        contactCoachBtn.textContent = "Hide Contact Info";
      } else {
        coachContactNote.setAttribute("hidden", "");
        contactCoachBtn.textContent = "Contact";
      }
    });
  }

  // Initialize progress bar state on page load
  updateProgressBar();
});
