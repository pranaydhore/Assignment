const endpoint = "https://eox343u4z248lm0.m.pipedream.net";

// Fees modal
const feesModal2 = document.getElementById("feesModal2");
const feesBtn2 = document.getElementById("feesBtn2");
const feesClose2 = document.getElementById("feesClose2");
const feesList2 = document.getElementById("feesList2");
const modalTitle2 = document.getElementById("modalTitle2");

feesBtn2.addEventListener("click", async () => {
  feesModal2.classList.remove("d-none");
  modalTitle2.textContent = "Course-wise Fees";
  feesList2.innerHTML = "<li>Loading...</li>";

  try {
    const res = await fetch("/api/nested.json");
    const json = await res.json();
    const uni = json.universities.find(u => u.id === "horizon");

    feesList2.innerHTML = Object.entries(uni.fees)
      .map(([c, v]) => `<li><b>${c}:</b> ${v}</li>`)
      .join("");
  } catch {
    feesList2.innerHTML = "<li>Error loading fees</li>";
  }
});

feesClose2.addEventListener("click", () => {
  feesModal2.classList.add("d-none");
});

// Brochure
document.getElementById("download2").addEventListener("click", (e) => {
  e.preventDefault();
  alert("Brochure download started");
});

// Form submit
document.getElementById("leadForm2").addEventListener("submit", async (e) => {
  e.preventDefault();
  const f = e.target;

  const data = {
    university: "Horizon Global University",
    fullName: f.fullName.value.trim(),
    email: f.email.value.trim(),
    phone: f.phone.value.trim(),
    state: f.state.value.trim(),
    course: f.course.value.trim(),
    intake: f.intake.value,
    consent: f.consent.checked
  };

  if (!/^\d{10}$/.test(data.phone)) {
    document.getElementById("resp2").innerHTML = "Enter valid 10-digit phone.";
    return;
  }

  try {
    const res = await fetch(endpoint, {
      method: "POST",
      headers: {"Content-Type": "application/json"},
      body: JSON.stringify(data)
    });

    if (res.ok) {
      document.getElementById("resp2").innerHTML = "Submitted successfully!";
      f.reset();
    } else {
      document.getElementById("resp2").innerHTML = "Submission failed.";
    }
  } catch {
    document.getElementById("resp2").innerHTML = "Network error.";
  }
});
