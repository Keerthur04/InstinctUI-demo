document.addEventListener('DOMContentLoaded', () => {
  // ============================================================
  // PATIENT DATASET
  // ============================================================
  const patientsData = {
    michael: {
      name: "Michael Johnson", sex: "Male", age: "67 years",
      dob: "08/21/1957", mrn: "000123456", fin: "000987654",
      avatar: "michael_johnson.png", allergies: "Penicillin (Hives), Sulfa (Rash)",
      hasAllergies: true, insurance: "Aetna Medicare Advantage",
      insuranceMeta: "Member ID: H1234 56789 | Group: 123456-001",
      pcp: "John Smith, MD", lastEncounter: "05/12/2024",
      drugSearch: "Atorvastatin 10 mg Tablet", dosageAmount: "10",
      dosageUnit: "mg", dosageForm: "Tablet",
      sig: "Take 1 tablet by mouth once daily at bedtime.",
      route: "Oral", frequency: "Once daily", quantityVal: "30",
      quantityUnit: "Tablet", durationDays: "30", refills: "2",
      diagnosis: "E78.2", priority: "Routine", notes: "",
      pharmacyName: "Walgreens #12345", pharmacyPref: true,
      pharmacyDetails: "123 Main St, Anytown, CA 90210 | (555) 123-4567 • Open until 9:00 PM",
      selectedMedName: "Atorvastatin 10 mg Tablet",
      selectedMedClass: "Statin HMG-CoA Reductase Inhibitor",
      dosageOptions: ["10 mg", "20 mg", "40 mg", "80 mg"], selectedDosageIdx: 0,
      allergyWarnings: [
        { title: "Penicillin (Hives)", desc: "Severe cutaneous allergy reaction risk" },
        { title: "Sulfa (Rash)", desc: "Moderate immune reaction risk" }
      ],
      drugInteractionsTitle: "No Interactions",
      drugInteractionsDesc: "No clinically significant drug-drug interactions detected.",
      copilotMed: "Atorvastatin", copilotIns: "Aetna Medicare",
      copilotCoverageDesc: "No restrictions, step therapy requirements, or prior authorizations were detected for this formulary tier.",
      gridFormulary: "Covered", gridTier: "Tier 1 (Preferred Generic)",
      gridPa: "Not Required", gridConfidence: "99%",
      copilotPharName: "Walgreens #12345", copilotPharAddr: "123 Main St, Anytown, CA 90210",
      copilotPharPhone: "(555) 123-4567", copilotPharExpected: "Same Day",
      policySubTitle: "Aetna Medicare Advantage Plan Year 2024",
      policyId: "AET-CARD-2024-A", policyCategory: "Cardiovascular Agents",
      policyQuote: "Coverage is provided for statin therapy for primary prevention of cardiovascular disease in adults aged 40-75 years with one or more <u><strong>cardiovascular risk factors</strong></u> and an estimated 10-year CVD risk of 10% or greater or <u><strong>mixed hyperlipidemia (E78.2)</strong></u>.",
      checklist: [
        { text: "Diagnosis (E78.2)" }, { text: "Cholesterol Levels (LDL > 130 mg/dL)" },
        { text: "Age (67 years)" }, { text: "Indication (Cardiovascular prevention)" },
        { text: "Medication (Atorvastatin)" }
      ],
      evidenceMatrix: [
        { req: "Age 40-75", ev: "67 years", boldGreen: true },
        { req: "Diagnosis", ev: "E78.2 (Mixed hyperlipidemia)", boldGreen: false },
        { req: "Statin class", ev: "Atorvastatin", boldGreen: false }
      ]
    },

    sarah: {
      name: "Sarah Johnson", sex: "Female", age: "45 years",
      dob: "05/12/1978", mrn: "882910-B", fin: "998231-A",
      avatar: "sarah_johnson.png", allergies: "None", hasAllergies: false,
      insurance: "UnitedHealthcare Commercial",
      insuranceMeta: "Member ID: UHC882910 | Group: 082-COM-24",
      pcp: "Dr. Julian Vance", lastEncounter: "05/12/2026",
      drugSearch: "Wegovy (Semaglutide) 1mg/0.5mL", dosageAmount: "1",
      dosageUnit: "mg/0.5mL", dosageForm: "Pen",
      sig: "Inject 1mg subcutaneously in the abdomen, thigh, or upper arm once weekly on the same day each week.",
      route: "Subcutaneous", frequency: "Once Weekly", quantityVal: "4",
      quantityUnit: "Pens", durationDays: "28", refills: "5",
      diagnosis: "E66.01", priority: "Routine", notes: "",
      pharmacyName: "CVS Pharmacy #4829", pharmacyPref: true,
      pharmacyDetails: "123 Main St, Anytown, ST 12345 | (555) 987-6543 • Open until 10:00 PM",
      selectedMedName: "Wegovy (Semaglutide) 1mg/0.5mL",
      selectedMedClass: "Anti-Obesity Medications",
      dosageOptions: ["0.25 mg", "0.5 mg", "1.0 mg", "1.7 mg", "2.4 mg"], selectedDosageIdx: 2,
      allergyWarnings: [],
      drugInteractionsTitle: "No Interactions",
      drugInteractionsDesc: "No clinically significant drug-drug interactions detected.",
      copilotMed: "Wegovy", copilotIns: "UnitedHealthcare",
      copilotCoverageDesc: "No prior authorization, step therapy requirements, quantity limits, or formulary restrictions detected.",
      gridFormulary: "Covered", gridTier: "Preferred (Tier 2)",
      gridPa: "Not Required", gridConfidence: "99%",
      copilotPharName: "CVS Pharmacy #4829", copilotPharAddr: "123 Main St, Anytown, ST 12345",
      copilotPharPhone: "(555) 987-6543", copilotPharExpected: "Same Day",
      policySubTitle: "UnitedHealthcare Commercial - Plan Year 2024",
      policyId: "UHC-PHARM-082", policyCategory: "Anti-Obesity Medications",
      policyQuote: "Coverage is provided for anti-obesity medications when patient has a BMI of <u><strong>30 kg/m² or greater</strong></u> OR a BMI of 27 kg/m² or greater with at least one <u><strong>weight-related comorbid condition</strong></u>.",
      checklist: [
        { text: "Diagnosis (E66.01)" }, { text: "BMI (31.4 kg/m²)" },
        { text: "Comorbidity (Hypertension)" }, { text: "Age (45 years)" },
        { text: "Medication (Wegovy)" }
      ],
      evidenceMatrix: [
        { req: "BMI ≥ 30", ev: "31.4 kg/m²", boldGreen: true },
        { req: "Comorbidity", ev: "Hypertension", boldGreen: false },
        { req: "Diagnosis", ev: "E66.01", boldGreen: false }
      ]
    }
  };

  // ============================================================
  // STATE TRACKING
  // ============================================================
  let activePatientKey = 'michael';
  let activeScenarioKey = 'cleared';
  let preflightRunning = false;

  // ============================================================
  // DOM SELECTORS — Patient Banner
  // ============================================================
  const patientAvatarImg = document.getElementById('patientAvatarImg');
  const patientNameText = document.getElementById('patientNameText');
  const patientSexText = document.getElementById('patientSexText');
  const patientAgeText = document.getElementById('patientAgeText');
  const patientDobText = document.getElementById('patientDobText');
  const patientMrnText = document.getElementById('patientMrnText');
  const patientFinText = document.getElementById('patientFinText');
  const patientAllergiesText = document.getElementById('patientAllergiesText');
  const patientAllergiesBlock = document.getElementById('patientAllergiesBlock');
  const patientInsuranceNameText = document.getElementById('patientInsuranceNameText');
  const patientInsuranceMetaText = document.getElementById('patientInsuranceMetaText');
  const patientPcpText = document.getElementById('patientPcpText');
  const patientLastEncounterText = document.getElementById('patientLastEncounterText');

  // Left Form
  const inputDrugSearch = document.getElementById('inputDrugSearch');
  const inputDosageAmount = document.getElementById('inputDosageAmount');
  const selectDosageUnit = document.getElementById('selectDosageUnit');
  const selectDosageForm = document.getElementById('selectDosageForm');
  const textareaDirections = document.getElementById('textareaDirections');
  const textareaDirectionsCounter = document.getElementById('textareaDirectionsCounter');
  const selectRoute = document.getElementById('selectRoute');
  const selectFrequency = document.getElementById('selectFrequency');
  const inputQuantityVal = document.getElementById('inputQuantityVal');
  const selectQuantityUnit = document.getElementById('selectQuantityUnit');
  const inputDurationDays = document.getElementById('inputDurationDays');
  const inputRefillsVal = document.getElementById('inputRefillsVal');
  const selectDiagnosisCode = document.getElementById('selectDiagnosisCode');
  const selectPriority = document.getElementById('selectPriority');
  const textareaNotes = document.getElementById('textareaNotes');

  // Pharmacy
  const pharmacyNameText = document.getElementById('pharmacyNameText');
  const pharmacyDetailsText = document.getElementById('pharmacyDetailsText');

  // Workspace Right Column
  const selectedMedNameText = document.getElementById('selectedMedNameText');
  const selectedMedClassText = document.getElementById('selectedMedClassText');
  const selectedMedDosageGrid = document.getElementById('selectedMedDosageGrid');
  const allergyWarningsListContainer = document.getElementById('allergyWarningsListContainer');
  const allergyWarningsCard = document.getElementById('allergyWarningsCard');
  const drugInteractionsTitle = document.getElementById('drugInteractionsTitle');
  const drugInteractionsDesc = document.getElementById('drugInteractionsDesc');

  // Co-Pilot State A
  const copilotSidebar = document.getElementById('copilotSidebar');
  const copilotMedText = document.getElementById('copilotMedText');
  const copilotInsText = document.getElementById('copilotInsText');
  const copilotCoverageDesc = document.getElementById('copilotCoverageDesc');
  const gridFormularyVal = document.getElementById('gridFormularyVal');
  const gridTierVal = document.getElementById('gridTierVal');
  const gridPaVal = document.getElementById('gridPaVal');
  const gridConfidenceVal = document.getElementById('gridConfidenceVal');
  const copilotPharName = document.getElementById('copilotPharName');
  const copilotPharAddr = document.getElementById('copilotPharAddr');
  const copilotPharPhone = document.getElementById('copilotPharPhone');
  const copilotPharExpected = document.getElementById('copilotPharExpected');

  // Co-Pilot State B
  const copilotPolicySubTitle = document.getElementById('copilotPolicySubTitle');
  const policyIdVal = document.getElementById('policyIdVal');
  const policyCategoryVal = document.getElementById('policyCategoryVal');
  const policyQuoteText = document.getElementById('policyQuoteText');
  const copilotChecklistSection = document.getElementById('copilotChecklistSection');
  const evidenceMatrixBody = document.getElementById('evidenceMatrixBody');

  // Scenario pills (inline switcher)
  const scenarioSelectorWrapper = document.getElementById('scenarioSelectorWrapper');
  const pillScenarioCleared = document.getElementById('pillScenarioCleared');
  const pillScenarioStepTherapy = document.getElementById('pillScenarioStepTherapy');
  const pillScenarioMissingLab = document.getElementById('pillScenarioMissingLab');
  const pillScenarioTrackedCase = document.getElementById('pillScenarioTrackedCase');

  // State panels
  const stateASummary = document.getElementById('stateASummary');
  const stateBEvidence = document.getElementById('stateBEvidence');
  const stateCStepTherapy = document.getElementById('stateCStepTherapy');
  const stateDAppealDraft = document.getElementById('stateDAppealDraft');
  const statePreflightLoader = document.getElementById('statePreflightLoader');
  const stateMissingLab = document.getElementById('stateMissingLab');
  const stateTrackedCase = document.getElementById('stateTrackedCase');

  // State C/D buttons
  const btnSwitchToAlternative = document.getElementById('btnSwitchToAlternative');
  const btnGenerateStepAppeal = document.getElementById('btnGenerateStepAppeal');
  const btnBackToReviewStep = document.getElementById('btnBackToReviewStep');
  const btnSignSubmitToPayer = document.getElementById('btnSignSubmitToPayer');
  const btnEditAppealText = document.getElementById('btnEditAppealText');
  const appealTextContainer = document.getElementById('appealTextContainer');

  // State E buttons
  const btnOrderMissingLabs = document.getElementById('btnOrderMissingLabs');
  const btnDraftMissingLabAppeal = document.getElementById('btnDraftMissingLabAppeal');
  const btnBlockerOrderLabs = document.getElementById('btnBlockerOrderLabs');
  const btnHoldForLabs = document.getElementById('btnHoldForLabs');

  // State F buttons
  const btnSendPatientUpdate = document.getElementById('btnSendPatientUpdate');
  const btnViewFullCase = document.getElementById('btnViewFullCase');
  const btnCloseCase = document.getElementById('btnCloseCase');

  // Footers
  const footerContentStateA = document.getElementById('footerContentStateA');
  const footerContentStateB = document.getElementById('footerContentStateB');
  const footerContentStateD = document.getElementById('footerContentStateD');
  const footerContentStateE = document.getElementById('footerContentStateE');
  const footerContentStateF = document.getElementById('footerContentStateF');

  // Global action buttons
  const btnCoverageDetails = document.getElementById('btnCoverageDetails');
  const btnReturnToReview = document.getElementById('btnReturnToReview');
  const btnBackToReview = document.getElementById('btnBackToReview');
  const btnSwitchPatient = document.getElementById('btnSwitchPatient');
  const btnSignSendPrescription = document.getElementById('btnSignSendPrescription');
  const toastPrescription = document.getElementById('toastPrescription');
  const toastPrescriptionText = document.getElementById('toastPrescriptionText');

  // Preflight checklist rows
  const preflightStatusText = document.getElementById('preflightStatusText');
  const pfc1 = document.getElementById('pfc1');
  const pfc2 = document.getElementById('pfc2');
  const pfc3 = document.getElementById('pfc3');
  const pfc4 = document.getElementById('pfc4');

  // Demo Control Center
  const demoControlCenter = document.getElementById('demoControlCenter');
  const btnCollapseDemoCC = document.getElementById('btnCollapseDemoCC');
  const demoCCBody = document.getElementById('demoCCBody');
  const demoPatientMichael = document.getElementById('demoPatientMichael');
  const demoPatientSarah = document.getElementById('demoPatientSarah');
  const demoScenarioLabel = document.getElementById('demoScenarioLabel');
  const demoScenarioList = document.getElementById('demoScenarioList');
  const demoScenario1 = document.getElementById('demoScenario1');
  const demoScenario2 = document.getElementById('demoScenario2');
  const demoScenario3 = document.getElementById('demoScenario3');
  const demoScenario4 = document.getElementById('demoScenario4');

  // Blocker Modal
  const blockerModal = document.getElementById('blockerModal');
  const blockerModalTitle = document.getElementById('blockerModalTitle');
  const blockerModalDesc = document.getElementById('blockerModalDesc');
  const btnBlockerResolve = document.getElementById('btnBlockerResolve');
  const btnBlockerDismiss = document.getElementById('btnBlockerDismiss');

  // ============================================================
  // RENDER PATIENT
  // ============================================================
  function renderPatient(key) {
    const data = patientsData[key];
    if (!data) return;

    // Banner
    patientAvatarImg.src = data.avatar;
    patientAvatarImg.alt = data.name;
    patientNameText.textContent = data.name;
    patientSexText.textContent = data.sex;
    patientAgeText.textContent = data.age;
    patientDobText.textContent = data.dob;
    patientMrnText.textContent = data.mrn;
    patientFinText.textContent = data.fin;

    if (data.hasAllergies) {
      patientAllergiesText.textContent = data.allergies;
      patientAllergiesText.classList.remove('none');
      patientAllergiesBlock.style.display = 'flex';
    } else {
      patientAllergiesText.textContent = "No Known Allergies";
      patientAllergiesText.classList.add('none');
      patientAllergiesBlock.style.display = 'none';
    }

    patientInsuranceNameText.textContent = data.insurance;
    patientInsuranceMetaText.textContent = data.insuranceMeta;
    patientPcpText.textContent = data.pcp;
    patientLastEncounterText.textContent = data.lastEncounter;

    // Form
    inputDrugSearch.value = data.drugSearch;
    inputDosageAmount.value = data.dosageAmount;
    selectDosageUnit.value = data.dosageUnit;
    selectDosageForm.value = data.dosageForm;
    selectQuantityUnit.value = data.quantityUnit;
    textareaDirections.value = data.sig;
    updateDirectionsCounter();
    selectRoute.value = data.route;
    selectFrequency.value = data.frequency;
    inputQuantityVal.value = data.quantityVal;
    inputDurationDays.value = data.durationDays;
    inputRefillsVal.value = data.refills;
    selectDiagnosisCode.value = data.diagnosis;
    selectPriority.value = data.priority;
    textareaNotes.value = data.notes;

    // Pharmacy
    pharmacyNameText.textContent = data.pharmacyName;
    pharmacyDetailsText.textContent = data.pharmacyDetails;

    // Workspace right column
    selectedMedNameText.textContent = data.selectedMedName;
    selectedMedClassText.textContent = data.selectedMedClass;

    selectedMedDosageGrid.innerHTML = '';
    data.dosageOptions.forEach((option, idx) => {
      const btn = document.createElement('button');
      btn.className = `btn-dosage-option ${idx === data.selectedDosageIdx ? 'active' : ''}`;
      btn.textContent = option;
      btn.addEventListener('click', () => {
        selectedMedDosageGrid.querySelectorAll('.btn-dosage-option').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const n = parseFloat(option);
        if (!isNaN(n)) inputDosageAmount.value = n;
      });
      selectedMedDosageGrid.appendChild(btn);
    });

    allergyWarningsListContainer.innerHTML = '';
    if (data.allergyWarnings.length > 0) {
      allergyWarningsCard.style.display = 'block';
      data.allergyWarnings.forEach(w => {
        const item = document.createElement('div');
        item.className = 'warning-item';
        item.innerHTML = `
          <svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path><line x1="12" y1="9" x2="12" y2="13"></line><line x1="12" y1="17" x2="12.01" y2="17"></line></svg>
          <div class="warning-text-group">
            <span class="warning-title">${w.title}</span>
            <span class="warning-desc">${w.desc}</span>
          </div>`;
        allergyWarningsListContainer.appendChild(item);
      });
    } else {
      allergyWarningsCard.style.display = 'none';
    }

    drugInteractionsTitle.textContent = data.drugInteractionsTitle;
    drugInteractionsDesc.textContent = data.drugInteractionsDesc;

    // Co-Pilot State A
    copilotMedText.textContent = data.copilotMed;
    copilotInsText.textContent = data.copilotIns;
    copilotCoverageDesc.textContent = data.copilotCoverageDesc;
    gridFormularyVal.textContent = data.gridFormulary;
    gridTierVal.textContent = data.gridTier;
    gridPaVal.textContent = data.gridPa;
    gridConfidenceVal.textContent = data.gridConfidence;
    copilotPharName.textContent = data.copilotPharName;
    copilotPharAddr.textContent = data.copilotPharAddr;
    copilotPharPhone.textContent = data.copilotPharPhone;
    copilotPharExpected.textContent = data.copilotPharExpected;

    // Co-Pilot State B
    copilotPolicySubTitle.textContent = data.policySubTitle;
    policyIdVal.textContent = data.policyId;
    policyCategoryVal.textContent = data.policyCategory;
    policyQuoteText.innerHTML = data.policyQuote;

    copilotChecklistSection.innerHTML = '<span class="checklist-title">Why This Medication Qualifies</span>';
    data.checklist.forEach(item => {
      const row = document.createElement('div');
      row.className = 'checklist-row';
      row.innerHTML = `
        <div class="checklist-left">
          <span class="checklist-check-icon"><svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg></span>
          <span>${item.text}</span>
        </div>
        <span class="checklist-tag-matched">MATCHED</span>`;
      copilotChecklistSection.appendChild(row);
    });

    evidenceMatrixBody.innerHTML = '';
    data.evidenceMatrix.forEach(row => {
      const tr = document.createElement('tr');
      tr.innerHTML = `<td class="col-req">${row.req}</td><td class="col-ev ${row.boldGreen ? 'bold-green' : ''}">${row.ev}</td>`;
      evidenceMatrixBody.appendChild(tr);
    });

    updateSidebarView();
  }

  // ============================================================
  // CHARACTER COUNTER
  // ============================================================
  function updateDirectionsCounter() {
    if (textareaDirections && textareaDirectionsCounter) {
      textareaDirectionsCounter.textContent = `${textareaDirections.value.length} / 200`;
    }
  }
  if (textareaDirections) textareaDirections.addEventListener('input', updateDirectionsCounter);

  // ============================================================
  // SIDEBAR VIEW MANAGER — hides all panels, shows correct one
  // ============================================================
  const ALL_PANELS = [stateASummary, stateBEvidence, stateCStepTherapy, stateDAppealDraft, statePreflightLoader, stateMissingLab, stateTrackedCase];
  const ALL_FOOTERS = [footerContentStateA, footerContentStateB, footerContentStateD, footerContentStateE, footerContentStateF];

  function hideAllPanels() {
    ALL_PANELS.forEach(p => { if (p) p.style.display = 'none'; });
    ALL_FOOTERS.forEach(f => { if (f) f.style.display = 'none'; });
    copilotSidebar.classList.remove('state-b-active');
  }

  function syncScenarioPills() {
    [pillScenarioCleared, pillScenarioStepTherapy, pillScenarioMissingLab, pillScenarioTrackedCase].forEach(p => {
      if (p) p.classList.remove('active');
    });
    const map = {
      'cleared': pillScenarioCleared,
      'step-therapy': pillScenarioStepTherapy,
      'missing-lab': pillScenarioMissingLab,
      'tracked-case': pillScenarioTrackedCase
    };
    if (map[activeScenarioKey]) map[activeScenarioKey].classList.add('active');
  }

  function updateSidebarView() {
    hideAllPanels();

    if (activePatientKey === 'michael') {
      scenarioSelectorWrapper.style.display = 'none';
      stateASummary.style.display = 'block';
      footerContentStateA.style.display = 'flex';
      return;
    }

    // Sarah — show scenario switcher
    scenarioSelectorWrapper.style.display = 'block';
    syncScenarioPills();

    switch (activeScenarioKey) {
      case 'cleared':
        stateASummary.style.display = 'block';
        footerContentStateA.style.display = 'flex';
        break;
      case 'step-therapy':
        stateCStepTherapy.style.display = 'block';
        break;
      case 'missing-lab':
        stateMissingLab.style.display = 'block';
        footerContentStateE.style.display = 'flex';
        break;
      case 'tracked-case':
        stateTrackedCase.style.display = 'block';
        footerContentStateF.style.display = 'flex';
        break;
    }

    const sc = copilotSidebar.querySelector('.sidebar-scroll-container');
    if (sc) sc.scrollTop = 0;
  }

  // ============================================================
  // PREFLIGHT ANIMATION
  // ============================================================
  function triggerPreflight(onComplete) {
    if (preflightRunning) return;
    preflightRunning = true;

    hideAllPanels();
    scenarioSelectorWrapper.style.display = 'none';
    statePreflightLoader.style.display = 'block';

    // Reset checklist rows
    [pfc1, pfc2, pfc3, pfc4].forEach(row => {
      if (!row) return;
      row.style.opacity = '0.3';
      const spinner = row.querySelector('.pfc-spinner');
      if (spinner) { spinner.classList.add('idle'); spinner.classList.remove('done'); }
    });
    if (preflightStatusText) preflightStatusText.textContent = 'Scanning patient chart...';

    const steps = [
      { row: pfc1, delay: 0, label: 'Checking formulary coverage...' },
      { row: pfc2, delay: 700, label: 'Verifying step-therapy requirements...' },
      { row: pfc3, delay: 1400, label: 'Checking prior auth triggers...' },
      { row: pfc4, delay: 2100, label: 'Reviewing lab evidence...' },
    ];

    steps.forEach(({ row, delay, label }) => {
      setTimeout(() => {
        if (!row) return;
        row.style.opacity = '1';
        const spinner = row.querySelector('.pfc-spinner');
        if (spinner) { spinner.classList.remove('idle', 'done'); }
        if (preflightStatusText) preflightStatusText.textContent = label;
      }, delay);

      setTimeout(() => {
        if (!row) return;
        const spinner = row.querySelector('.pfc-spinner');
        if (spinner) { spinner.classList.add('done'); spinner.classList.remove('idle'); }
      }, delay + 550);
    });

    setTimeout(() => {
      preflightRunning = false;
      statePreflightLoader.style.display = 'none';
      if (onComplete) onComplete();
    }, 3200);
  }

  // ============================================================
  // DEMO CONTROL CENTER LOGIC
  // ============================================================
  let demoCollapsed = false;

  if (btnCollapseDemoCC) {
    btnCollapseDemoCC.addEventListener('click', () => {
      demoCollapsed = !demoCollapsed;
      if (demoCCBody) demoCCBody.classList.toggle('collapsed', demoCollapsed);
      const svg = btnCollapseDemoCC.querySelector('svg');
      if (svg) svg.style.transform = demoCollapsed ? 'rotate(180deg)' : '';
    });
  }

  function setDemoPatient(patientKey) {
    [demoPatientMichael, demoPatientSarah].forEach(b => b && b.classList.remove('active'));
    if (patientKey === 'michael') {
      demoPatientMichael && demoPatientMichael.classList.add('active');
      demoScenarioLabel && (demoScenarioLabel.style.display = 'none');
      demoScenarioList && (demoScenarioList.style.display = 'none');
    } else {
      demoPatientSarah && demoPatientSarah.classList.add('active');
      demoScenarioLabel && (demoScenarioLabel.style.display = 'block');
      demoScenarioList && (demoScenarioList.style.display = 'flex');
    }
  }

  function setDemoScenario(num) {
    [demoScenario1, demoScenario2, demoScenario3, demoScenario4].forEach(b => b && b.classList.remove('active'));
    const map = { 1: demoScenario1, 2: demoScenario2, 3: demoScenario3, 4: demoScenario4 };
    if (map[num]) map[num].classList.add('active');
  }

  // Demo patient buttons
  if (demoPatientMichael) {
    demoPatientMichael.addEventListener('click', () => {
      resetSarahToDefaults();
      activePatientKey = 'michael';
      activeScenarioKey = 'cleared';
      setDemoPatient('michael');
      triggerPreflight(() => {
        renderPatient('michael');
      });
    });
  }

  if (demoPatientSarah) {
    demoPatientSarah.addEventListener('click', () => {
      activePatientKey = 'sarah';
      activeScenarioKey = 'cleared';
      setDemoPatient('sarah');
      setDemoScenario(1);
      triggerPreflight(() => {
        renderPatient('sarah');
      });
    });
  }

  // Demo scenario buttons
  if (demoScenario1) {
    demoScenario1.addEventListener('click', () => {
      resetSarahToDefaults();
      activePatientKey = 'sarah';
      activeScenarioKey = 'cleared';
      setDemoScenario(1);
      triggerPreflight(() => { renderPatient('sarah'); });
    });
  }

  if (demoScenario2) {
    demoScenario2.addEventListener('click', () => {
      resetSarahToDefaults();
      activePatientKey = 'sarah';
      activeScenarioKey = 'step-therapy';
      setDemoScenario(2);
      triggerPreflight(() => { renderPatient('sarah'); });
    });
  }

  if (demoScenario3) {
    demoScenario3.addEventListener('click', () => {
      resetSarahToDefaults();
      activePatientKey = 'sarah';
      activeScenarioKey = 'missing-lab';
      setDemoScenario(3);
      triggerPreflight(() => { renderPatient('sarah'); });
    });
  }

  if (demoScenario4) {
    demoScenario4.addEventListener('click', () => {
      resetSarahToDefaults();
      activePatientKey = 'sarah';
      activeScenarioKey = 'tracked-case';
      setDemoScenario(4);
      triggerPreflight(() => { renderPatient('sarah'); });
    });
  }

  // ============================================================
  // PATIENT SWITCH (banner button)
  // ============================================================
  function resetSarahToDefaults() {
    const d = patientsData.sarah;
    d.drugSearch = "Wegovy (Semaglutide) 1mg/0.5mL";
    d.dosageAmount = "1"; d.dosageUnit = "mg/0.5mL"; d.dosageForm = "Pen";
    d.sig = "Inject 1mg subcutaneously in the abdomen, thigh, or upper arm once weekly on the same day each week.";
    d.route = "Subcutaneous"; d.frequency = "Once Weekly"; d.quantityVal = "4";
    d.quantityUnit = "Pens"; d.durationDays = "28"; d.refills = "5";
    d.diagnosis = "E66.01"; d.selectedMedName = "Wegovy (Semaglutide) 1mg/0.5mL";
    d.selectedMedClass = "Anti-Obesity Medications";
    d.dosageOptions = ["0.25 mg", "0.5 mg", "1.0 mg", "1.7 mg", "2.4 mg"]; d.selectedDosageIdx = 2;
    d.copilotMed = "Wegovy"; d.copilotIns = "UnitedHealthcare";
    d.copilotCoverageDesc = "No prior authorization, step therapy requirements, quantity limits, or formulary restrictions detected.";
    d.gridFormulary = "Covered"; d.gridTier = "Preferred (Tier 2)";
    d.gridPa = "Not Required"; d.gridConfidence = "99%";
  }

  if (btnSwitchPatient) {
    btnSwitchPatient.addEventListener('click', () => {
      resetSarahToDefaults();
      activePatientKey = (activePatientKey === 'michael') ? 'sarah' : 'michael';
      activeScenarioKey = 'cleared';
      setDemoPatient(activePatientKey);
      if (activePatientKey === 'sarah') setDemoScenario(1);
      triggerPreflight(() => { renderPatient(activePatientKey); });
    });
  }

  // ============================================================
  // INLINE SCENARIO PILLS
  // ============================================================
  if (pillScenarioCleared) {
    pillScenarioCleared.addEventListener('click', () => {
      resetSarahToDefaults();
      activeScenarioKey = 'cleared';
      triggerPreflight(() => { renderPatient('sarah'); });
    });
  }
  if (pillScenarioStepTherapy) {
    pillScenarioStepTherapy.addEventListener('click', () => {
      resetSarahToDefaults();
      activeScenarioKey = 'step-therapy';
      triggerPreflight(() => { renderPatient('sarah'); });
    });
  }
  if (pillScenarioMissingLab) {
    pillScenarioMissingLab.addEventListener('click', () => {
      resetSarahToDefaults();
      activeScenarioKey = 'missing-lab';
      triggerPreflight(() => { renderPatient('sarah'); });
    });
  }
  if (pillScenarioTrackedCase) {
    pillScenarioTrackedCase.addEventListener('click', () => {
      resetSarahToDefaults();
      activeScenarioKey = 'tracked-case';
      triggerPreflight(() => { renderPatient('sarah'); });
    });
  }

  // ============================================================
  // STATE A → B TRANSITIONS
  // ============================================================
  function showStateB() {
    hideAllPanels();
    stateBEvidence.style.display = 'block';
    footerContentStateB.style.display = 'flex';
    copilotSidebar.classList.add('state-b-active');
    const sc = copilotSidebar.querySelector('.sidebar-scroll-container');
    if (sc) sc.scrollTop = 0;
  }
  if (btnCoverageDetails) btnCoverageDetails.addEventListener('click', showStateB);
  if (btnReturnToReview) btnReturnToReview.addEventListener('click', updateSidebarView);
  if (btnBackToReview) btnBackToReview.addEventListener('click', updateSidebarView);

  // ============================================================
  // STATE C: STEP THERAPY ACTIONS
  // ============================================================
  if (btnGenerateStepAppeal) {
    btnGenerateStepAppeal.addEventListener('click', () => {
      hideAllPanels();
      scenarioSelectorWrapper.style.display = 'none';
      stateDAppealDraft.style.display = 'block';
      footerContentStateD.style.display = 'flex';
      const sc = copilotSidebar.querySelector('.sidebar-scroll-container');
      if (sc) sc.scrollTop = 0;
    });
  }

  if (btnSwitchToAlternative) {
    btnSwitchToAlternative.addEventListener('click', () => {
      showToast("Medication switched to Metformin ER 500mg!");
      const d = patientsData.sarah;
      d.drugSearch = "Metformin ER 500 mg Tablet"; d.dosageAmount = "500";
      d.dosageUnit = "mg"; d.dosageForm = "Tablet";
      d.sig = "Take 1 tablet by mouth once daily at bedtime with dinner.";
      d.route = "Oral"; d.frequency = "Once daily"; d.quantityVal = "30";
      d.quantityUnit = "Tablet"; d.durationDays = "30"; d.refills = "2";
      d.diagnosis = "E11.9"; d.selectedMedName = "Metformin ER 500 mg Tablet";
      d.selectedMedClass = "Biguanide Oral Antidiabetic";
      d.dosageOptions = ["500 mg", "1000 mg", "1500 mg", "2000 mg"]; d.selectedDosageIdx = 0;
      d.copilotMed = "Metformin ER";
      d.copilotCoverageDesc = "Metformin ER is a Tier 1 Preferred Generic. Coverage confirmed with no prior authorization required.";
      d.gridFormulary = "Covered"; d.gridTier = "Tier 1 (Preferred Generic)";
      d.gridPa = "Not Required"; d.gridConfidence = "99%";
      activeScenarioKey = 'cleared';
      renderPatient('sarah');
    });
  }

  // ============================================================
  // STATE D: APPEAL ACTIONS
  // ============================================================
  if (btnBackToReviewStep) {
    btnBackToReviewStep.addEventListener('click', () => {
      activeScenarioKey = 'step-therapy';
      updateSidebarView();
    });
  }

  if (btnSignSubmitToPayer) {
    btnSignSubmitToPayer.addEventListener('click', () => {
      showToast("Step-Therapy Exception Request transmitted to UnitedHealthcare!");
      const orig = btnSignSubmitToPayer.innerHTML;
      btnSignSubmitToPayer.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg> Appeal Submitted`;
      btnSignSubmitToPayer.style.backgroundColor = '#10B981';
      btnSignSubmitToPayer.disabled = true;
      setTimeout(() => {
        btnSignSubmitToPayer.innerHTML = orig;
        btnSignSubmitToPayer.style.backgroundColor = '';
        btnSignSubmitToPayer.disabled = false;
        activeScenarioKey = 'step-therapy';
        updateSidebarView();
      }, 4000);
    });
  }

  if (btnEditAppealText) {
    btnEditAppealText.addEventListener('click', e => {
      e.preventDefault();
      if (appealTextContainer) {
        appealTextContainer.focus();
        const target = appealTextContainer.querySelector('.ai-inserted');
        if (target) {
          const range = document.createRange();
          range.selectNodeContents(target);
          const sel = window.getSelection();
          sel.removeAllRanges();
          sel.addRange(range);
        }
      }
    });
  }

  // ============================================================
  // STATE E: MISSING LAB ACTIONS
  // ============================================================
  if (btnOrderMissingLabs) {
    btnOrderMissingLabs.addEventListener('click', () => {
      showToast("Lab orders placed: HbA1c + BMI Documentation. Prescription held pending results.");
      setTimeout(() => {
        activeScenarioKey = 'tracked-case';
        setDemoScenario(4);
        updateSidebarView();
      }, 2500);
    });
  }

  if (btnDraftMissingLabAppeal) {
    btnDraftMissingLabAppeal.addEventListener('click', () => {
      showToast("Medical necessity appeal draft created.");
    });
  }

  if (btnBlockerOrderLabs) {
    btnBlockerOrderLabs.addEventListener('click', () => {
      showToast("Lab orders placed. Prescription held pending results.");
      setTimeout(() => {
        activeScenarioKey = 'tracked-case';
        setDemoScenario(4);
        updateSidebarView();
      }, 2500);
    });
  }

  if (btnHoldForLabs) {
    btnHoldForLabs.addEventListener('click', () => {
      showToast("Prescription status set to: Pending Labs.");
    });
  }

  // ============================================================
  // STATE F: TRACKED CASE ACTIONS
  // ============================================================
  if (btnSendPatientUpdate) {
    btnSendPatientUpdate.addEventListener('click', () => {
      showToast("Patient update sent via SMS to Sarah Johnson.");
    });
  }

  if (btnViewFullCase) {
    btnViewFullCase.addEventListener('click', () => {
      alert("Case #INST-2024-0847 — Full case details would open in the Instinct Case Management portal.");
    });
  }

  if (btnCloseCase) {
    btnCloseCase.addEventListener('click', () => {
      showToast("Case #INST-2024-0847 closed.");
      setTimeout(() => {
        activeScenarioKey = 'cleared';
        updateSidebarView();
      }, 2000);
    });
  }

  // ============================================================
  // SIGN & SEND — BLOCKER INTERCEPTION
  // ============================================================
  if (btnSignSendPrescription) {
    btnSignSendPrescription.addEventListener('click', () => {
      const isBlocker = activePatientKey === 'sarah' &&
        (activeScenarioKey === 'step-therapy' || activeScenarioKey === 'missing-lab');

      if (isBlocker) {
        if (activeScenarioKey === 'step-therapy') {
          blockerModalTitle.textContent = "Step-Therapy Blocker Active";
          blockerModalDesc.textContent = "UnitedHealthcare requires a clinical failure on Metformin ER before covering Wegovy. Submitting now will result in an automatic denial.";
        } else {
          blockerModalTitle.textContent = "Missing Lab Evidence";
          blockerModalDesc.textContent = "HbA1c and BMI documentation are required by UnitedHealthcare before this prescription can be approved. Please order the labs or submit a medical necessity appeal.";
        }
        blockerModal.style.display = 'flex';
        return;
      }

      // No blocker — send
      const data = patientsData[activePatientKey];
      showToast(`Prescription for ${data.copilotMed} successfully sent!`);
      const orig = btnSignSendPrescription.innerHTML;
      btnSignSendPrescription.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg> Prescription Transmitted`;
      btnSignSendPrescription.style.backgroundColor = '#10B981';
      btnSignSendPrescription.disabled = true;
      setTimeout(() => {
        btnSignSendPrescription.innerHTML = orig;
        btnSignSendPrescription.style.backgroundColor = '';
        btnSignSendPrescription.disabled = false;
      }, 5000);
    });
  }

  // Blocker Modal Buttons
  if (btnBlockerResolve) {
    btnBlockerResolve.addEventListener('click', () => {
      blockerModal.style.display = 'none';
      // Scroll sidebar to active blocker panel
      const sc = copilotSidebar.querySelector('.sidebar-scroll-container');
      if (sc) sc.scrollTop = 0;
    });
  }

  if (btnBlockerDismiss) {
    btnBlockerDismiss.addEventListener('click', () => {
      blockerModal.style.display = 'none';
      const data = patientsData[activePatientKey];
      showToast(`Prescription for ${data.copilotMed} sent (override).`);
    });
  }

  // Close modal on overlay click
  if (blockerModal) {
    blockerModal.addEventListener('click', e => {
      if (e.target === blockerModal) blockerModal.style.display = 'none';
    });
  }

  // ============================================================
  // TOAST UTILITY
  // ============================================================
  function showToast(message) {
    if (!toastPrescription || !toastPrescriptionText) return;
    toastPrescriptionText.textContent = message;
    toastPrescription.classList.add('show');
    setTimeout(() => toastPrescription.classList.remove('show'), 3500);
  }

  // ============================================================
  // LEFT NAV MENU HIGHLIGHTS
  // ============================================================
  const menuItems = document.querySelectorAll('.menu-item');
  menuItems.forEach(item => {
    item.addEventListener('click', e => {
      e.preventDefault();
      menuItems.forEach(m => m.classList.remove('active'));
      item.classList.add('active');
    });
  });

  // Policy action links
  const btnPrintPolicy = document.getElementById('btnPrintPolicy');
  if (btnPrintPolicy) btnPrintPolicy.addEventListener('click', e => { e.preventDefault(); window.print(); });

  const btnViewPdf = document.getElementById('btnViewPdf');
  if (btnViewPdf) btnViewPdf.addEventListener('click', () => {
    const data = patientsData[activePatientKey];
    alert(`Downloading policy coverage file: ${data.policyId}.pdf`);
  });

  const btnViewSource = document.getElementById('btnViewSource');
  if (btnViewSource) btnViewSource.addEventListener('click', () => {
    const data = patientsData[activePatientKey];
    alert(`Accessing source guidelines for: ${data.policyCategory}`);
  });

  // ============================================================
  // INITIAL RENDER
  // ============================================================
  renderPatient('michael');
  setDemoPatient('michael');
});
