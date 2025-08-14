// DOM elements
const symptomsInput = document.getElementById("symptomsInput")
const searchBtn = document.getElementById("searchBtn")
const loading = document.getElementById("loading")
const noResults = document.getElementById("noResults")
const resultsSection = document.getElementById("resultsSection")
const resultsTitle = document.getElementById("resultsTitle")
const resultsContainer = document.getElementById("resultsContainer")

// Suggestion badges
const suggestionBadges = document.querySelectorAll(".suggestion-badge")

// Event listeners
searchBtn.addEventListener("click", handleSearch)
symptomsInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") {
    handleSearch()
  }
})

// Add click listeners to suggestion badges
suggestionBadges.forEach((badge) => {
  badge.addEventListener("click", () => {
    const symptom = badge.getAttribute("data-symptom")
    symptomsInput.value = symptom
    handleSearch()
  })
})

// Search function
async function handleSearch() {
  const symptoms = symptomsInput.value.trim()

  if (!symptoms) return

  // Show loading
  hideAllSections()
  loading.classList.remove("hidden")
  searchBtn.disabled = true

  // Simulate API delay
  await new Promise((resolve) => setTimeout(resolve, 1000))

  // Search medicines
  const results = window.searchMedicines(symptoms) // Assuming searchMedicines is a global function

  // Hide loading
  loading.classList.add("hidden")
  searchBtn.disabled = false

  // Show results
  if (results.length === 0) {
    noResults.classList.remove("hidden")
  } else {
    displayResults(results)
  }
}

// Display results function
function displayResults(results) {
  resultsTitle.textContent = `الأدوية المقترحة (${results.length})`
  resultsContainer.innerHTML = ""

  results.forEach((medicine) => {
    const medicineCard = createMedicineCard(medicine)
    resultsContainer.appendChild(medicineCard)
  })

  resultsSection.classList.remove("hidden")
}

// Create medicine card
function createMedicineCard(medicine) {
  const card = document.createElement("div")
  card.className = "medicine-card"

  card.innerHTML = `
        <div class="medicine-header">
            <div class="medicine-info">
                <div class="medicine-icon">
                    <i class="fas fa-pills"></i>
                </div>
                <div>
                    <div class="medicine-name">${medicine.name}</div>
                    <div class="medicine-generic">${medicine.genericName}</div>
                </div>
            </div>
            <div class="prescription-badge ${medicine.prescriptionRequired ? "prescription-required" : "prescription-not-required"}">
                ${medicine.prescriptionRequired ? "يحتاج وصفة طبية" : "بدون وصفة"}
            </div>
        </div>
        
        <div class="medicine-content">
            <!-- Description -->
            <div class="medicine-section">
                <div class="section-header info">
                    <i class="fas fa-info-circle"></i>
                    <h3 class="section-title">وصف الدواء</h3>
                </div>
                <p class="medicine-description">${medicine.description}</p>
            </div>
            
            <div class="separator"></div>
            
            <!-- Uses/Benefits -->
            <div class="medicine-section">
                <div class="section-header benefits">
                    <i class="fas fa-check-circle"></i>
                    <h3 class="section-title">الاستخدامات والفوائد</h3>
                </div>
                <ul class="benefits-list">
                    ${medicine.uses.map((use) => `<li>${use}</li>`).join("")}
                </ul>
            </div>
            
            <div class="separator"></div>
            
            <!-- Side Effects -->
            <div class="medicine-section">
                <div class="section-header side-effects">
                    <i class="fas fa-exclamation-triangle"></i>
                    <h3 class="section-title">الآثار الجانبية المحتملة</h3>
                </div>
                <div class="side-effects-grid">
                    <div class="side-effects-column">
                        <h4>آثار جانبية شائعة:</h4>
                        <ul class="side-effects-list common-effects">
                            ${medicine.sideEffects.common.map((effect) => `<li>${effect}</li>`).join("")}
                        </ul>
                    </div>
                    <div class="side-effects-column">
                        <h4>آثار جانبية خطيرة:</h4>
                        <ul class="side-effects-list serious-effects">
                            ${medicine.sideEffects.serious.map((effect) => `<li>${effect}</li>`).join("")}
                        </ul>
                    </div>
                </div>
            </div>
            
            <!-- Dosage -->
            <div class="dosage-info">
                <h4>الجرعة المعتادة:</h4>
                <p class="dosage-text">${medicine.dosage}</p>
                <p class="dosage-warning">* يجب استشارة الطبيب أو الصيدلي لتحديد الجرعة المناسبة لحالتك</p>
            </div>
        </div>
    `

  return card
}

// Hide all sections
function hideAllSections() {
  loading.classList.add("hidden")
  noResults.classList.add("hidden")
  resultsSection.classList.add("hidden")
}
