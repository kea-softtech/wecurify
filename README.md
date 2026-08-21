1/8/26
modified: package-lock.json
modified: prisma/schema.prisma
modified: src/app/api/[model]/route.ts
modified: src/app/doctor/[id]/appointments/history/page.tsx
modified: src/app/doctor/[id]/clinic/[clinicId]/edit/page.tsx
modified: src/app/doctor/[id]/clinic/add/page.tsx
modified: src/component/interfaces/wecurify.ts
modified: src/component/lists/cliniclist.tsx
modified: src/component/main/appointment/bookslot.tsx
modified: src/component/main/consultation/followuptab.tsx
modified: src/component/main/consultation/testtab.tsx
modified: src/component/ui/cliniccard.tsx
modified: src/component/ui/mediaupload.tsx
modified: src/lib/relationTransform.ts
=> from clinic schedule creation removed shift changes in models and related components.
src/app/api/scheduleapi.tsx
src/component/forms/clinicform.tsx
src/component/main/clinic/ManageClinicScheduleModal.tsx
src/component/main/clinic/SessionModal.tsx
=>create above new files

5/8/26
modified: .env
modified: prisma/schema.prisma => added payment model and its relations
modified: src/app/api/[model]/route.ts=> updated for payment
modified: src/app/doctor/[id]/appointments/history/page.tsx
modified: src/component/interfaces/wecurify.ts
modified: src/component/lists/medicinelist.tsx
modified: src/component/lists/treatmentlist.tsx
modified: src/component/main/appointment/patientsearch.tsx
modified: src/component/main/appointment/symptomstab.tsx
modified: src/component/main/consultation/mainconsultation.tsx
modified: src/component/main/consultation/medicinetab.tsx
modified: src/component/main/consultation/summary.tsx
modified: src/component/main/consultation/symptomstab.tsx
modified: src/component/main/consultation/treatmenttab.tsx
modified: src/component/ui/consultationcard.tsx
modified: src/doctor/modalbox/medicinemodal.tsx
modified: src/doctor/modalbox/treatmentmodal.tsx

---

src/app/api/payment/
src/app/api/paymentapi.tsx
src/component/main/consultation/paymentmodal.tsx
src/hooks/usePayment.ts
=>created payment verify and order route and api. created hook for online payment handling.

---

modified: prisma/schema.prisma
modified: src/app/api/payment/verify/route.ts
modified: src/app/api/paymentapi.tsx
modified: src/app/doctor/[id]/appointments/history/page.tsx
modified: src/component/forms/patientRegister.tsx
modified: src/component/interfaces/wecurify.ts
modified: src/component/main/consultation/paymentmodal.tsx
modified: src/component/ui/consultationcard.tsx
modified: src/hooks/usePayment.ts
=> changes for cash payment method

---

8/11/26:
modified: .env
modified: prisma/schema.prisma
modified: src/app/api/payment/order/route.ts
modified: src/app/api/payment/verify/route.ts
modified: src/app/api/paymentapi.tsx
modified: src/app/doctor/[id]/appointments/history/page.tsx
modified: src/component/main/consultation/paymentmodal.tsx
modified: src/hooks/usePayment.ts
=> completed implementation for online mode when transaction status is cancelled/failed/success and when order is created accordingly changes in related route, ui, api funcation and prisma.schema

---

        modified:   src/app/doctor/[id]/lab-work/page.tsx
        modified:   src/component/common/AddOptionModal.tsx
        modified:   src/component/common/SearchableSelectField.tsx
        modified:   src/component/forms/addClinicform.tsx
        modified:   src/component/interfaces/wecurify.ts
        modified:   src/component/main/consultation/medicinemodal.tsx
        modified:   src/doctor/modalbox/medicinemodal.tsx
        modified:   src/doctor/modalbox/treatmentmodal.tsx
        modified:   src/lib/utils/inventorySchema.ts

=> resolved build error from above files

---

17/8/26
modified: .env
modified: package.json
modified: prisma/schema.prisma
modified: src/app/api/[model]/route.ts
modified: src/app/doctor/[id]/edit/page.tsx
deleted: src/component/interfaces/summary.tsx
modified: src/component/main/consultation/mainconsultation.tsx
modified: src/component/main/consultation/summary.tsx
modified: src/lib/apirequest.ts

---

package-lock.json
scripts/cron.ts
src/app/api/billingapi.tsx
src/app/api/prescription/
src/component/interfaces/billing.ts
src/component/interfaces/summary.ts
src/component/main/consultation/doctorbilling.tsx
src/component/main/consultation/paybillinginvoice.tsx
src/component/main/consultation/pdfusagecard.tsx
src/component/main/consultation/prescriptionviewer.tsx
src/lib/prescriptionhelper.ts
src/lib/razorpay.ts
=> completed billing for pdf generation when doctor downloads.
src/app/api/prescription/ under this route consist business logic for generate invoices, payment and download for prescription billing. creates helper function and respective UI for this requirement. created cron functionality to generate monthly invoices

21/8/26
modified: .env
modified: prisma/schema.prisma
modified: src/app/api/payment/order/route.ts
modified: src/component/forms/clinicform.tsx
modified: src/component/interfaces/wecurify.ts
modified: src/lib/apirequest.ts
modified: src/lib/relationTransform.ts
src/lib/razorpayLinkedAccount.ts
=> implemented billing for pdf usage . created razorpayLinkedAccount for create virtual razorpay acc.
