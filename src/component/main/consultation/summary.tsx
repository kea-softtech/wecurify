import {
  Document,
  Page,
  Text,
  View,
  StyleSheet,
  Image,
} from "@react-pdf/renderer";

import type { Appointment } from "../../interfaces/summary";
import { formatDate } from "../../interfaces/wecurify";

export const styles = StyleSheet.create({
  page: {
    paddingTop: 35,
    paddingBottom: 45,
    paddingLeft: 45,
    paddingRight: 45,
    fontFamily: "Helvetica",
    fontSize: 9,
    color: "#111827",
    backgroundColor: "#FFFFFF",
  },

  header: {
    marginBottom: 12,
  },

  headerTop: {
    flexDirection: "row",
    alignItems: "flex-start",
    paddingBottom: 14,
    borderBottomWidth: 1,
    borderBottomColor: "#D1D5DB",
  },

  logoContainer: {
    width: 80,
    height: 70,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 10,
  },

  logo: {
    width: 55,
    height: 55,
    objectFit: "contain",
  },

  clinicDetails: {
    flex: 1,
    paddingTop: 2,
  },

  clinicName: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#0F172A",
    marginBottom: 3,
  },

  clinicInfo: {
    fontSize: 8.5,
    color: "#374151",
    marginBottom: 2,
  },

  prescriptionTitleContainer: {
    width: 180,
    alignItems: "flex-end",
    paddingTop: 5,
  },

  prescriptionTitle: {
    fontSize: 14,
    fontWeight: "bold",
    color: "#111827",
    textAlign: "right",
  },

  prescriptionSubtitle: {
    fontSize: 8,
    color: "#6B7280",
    marginTop: 3,
    textAlign: "right",
  },

  doctorInfo: {
    fontSize: 8.5,
    color: "#374151",
    marginBottom: 2,
  },

  doctorEducation: {
    fontSize: 7.5,
    color: "#4B5563",
    marginBottom: 2,
    lineHeight: 1.2,
  },

  doctorBar: {
    flexDirection: "row",
    paddingTop: 10,
    paddingBottom: 10,
    borderBottomWidth: 1,
    borderBottomColor: "#D1D5DB",
  },

  doctorInfoContainer: {
    flex: 1,
    paddingRight: 15,
  },

  doctorName: {
    fontSize: 10,
    fontWeight: "bold",
    color: "#111827",
    marginBottom: 5,
  },

  educationContainer: {
    marginTop: 1,
  },

  degreeText: {
    fontSize: 7.5,
    color: "#374151",
    marginBottom: 2,
  },

  specializationText: {
    fontSize: 7.5,
    color: "#6B7280",
    marginBottom: 3,
  },

  dateContainer: {
    width: 105,
    alignItems: "flex-end",
    paddingTop: 1,
  },

  doctorDate: {
    fontSize: 8,
    color: "#374151",
    textAlign: "right",
  },

  patientSection: {
    marginTop: 12,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: "#D1D5DB",
    borderRadius: 4,
  },

  patientHeader: {
    backgroundColor: "#F3F4F6",
    paddingTop: 7,
    paddingBottom: 7,
    paddingLeft: 10,
    paddingRight: 10,
    borderBottomWidth: 1,
    borderBottomColor: "#D1D5DB",
  },

  patientHeaderText: {
    fontSize: 9,
    fontWeight: "bold",
    color: "#111827",
  },

  patientBody: {
    paddingTop: 8,
    paddingBottom: 8,
    paddingLeft: 10,
    paddingRight: 10,
  },

  patientRow: {
    flexDirection: "row",
    marginBottom: 7,
  },

  patientField: {
    width: "50%",
  },

  patientLabel: {
    fontSize: 7,
    color: "#6B7280",
    marginBottom: 2,
  },

  patientValue: {
    fontSize: 8.5,
    color: "#111827",
  },

  sectionBox: {
    borderWidth: 1,
    borderColor: "#D1D5DB",
    borderRadius: 4,
    marginBottom: 10,
    overflow: "hidden",
  },

  sectionTitle: {
    backgroundColor: "#F3F4F6",
    paddingTop: 7,
    paddingBottom: 7,
    paddingLeft: 10,
    paddingRight: 10,
    fontSize: 9,
    fontWeight: "bold",
    color: "#111827",
  },

  sectionContent: {
    paddingTop: 9,
    paddingBottom: 9,
    paddingLeft: 10,
    paddingRight: 10,
  },

  rxHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 8,
  },

  rxSymbol: {
    fontSize: 18,
    fontWeight: "bold",
    fontFamily: "Times-Roman",
    marginRight: 7,
    color: "#111827",
  },

  rxText: {
    fontSize: 9,
    fontWeight: "bold",
    color: "#374151",
  },

  table: {
    width: "100%",
    borderWidth: 1,
    borderColor: "#D1D5DB",
  },

  tableHeader: {
    flexDirection: "row",
    backgroundColor: "#F3F4F6",
    borderBottomWidth: 1,
    borderBottomColor: "#D1D5DB",
  },

  tableRow: {
    flexDirection: "row",
    borderBottomWidth: 1,
    borderBottomColor: "#E5E7EB",
    minHeight: 28,
    alignItems: "center",
  },

  lastTableRow: {
    flexDirection: "row",
    minHeight: 28,
    alignItems: "center",
  },

  cell: {
    fontSize: 7.5,
    paddingTop: 5,
    paddingBottom: 5,
    paddingLeft: 4,
    paddingRight: 4,
    borderRightWidth: 1,
    borderRightColor: "#E5E7EB",
  },

  headerCell: {
    fontSize: 7,
    fontWeight: "bold",
    color: "#374151",
  },

  centerCell: {
    textAlign: "center",
  },

  medicineName: {
    fontWeight: "bold",
  },

  bulletRow: {
    flexDirection: "row",
    marginBottom: 5,
    alignItems: "flex-start",
  },

  bullet: {
    width: 12,
    fontSize: 8,
    color: "#374151",
  },

  bulletText: {
    flex: 1,
    fontSize: 8,
    color: "#374151",
    lineHeight: 1.3,
  },

  followupRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingTop: 4,
    paddingBottom: 4,
  },

  followupLabel: {
    fontSize: 8,
    fontWeight: "bold",
    color: "#374151",
  },

  followupValue: {
    fontSize: 8,
    color: "#111827",
  },

  footer: {
    marginTop: 15,
    paddingTop: 10,
    borderTopWidth: 1,
    borderTopColor: "#D1D5DB",
  },

  footerNote: {
    fontSize: 7,
    color: "#6B7280",
    lineHeight: 1.4,
    textAlign: "center",
    marginBottom: 18,
  },

  signatureContainer: {
    width: 150,
    alignSelf: "flex-end",
    alignItems: "center",
  },

  signatureLine: {
    width: 130,
    borderTopWidth: 1,
    borderTopColor: "#374151",
    marginBottom: 5,
  },

  signatureDoctor: {
    fontSize: 8,
    fontWeight: "bold",
    color: "#111827",
  },

  signatureTitle: {
    fontSize: 7,
    color: "#6B7280",
    marginTop: 2,
  },

  pageFooter: {
    position: "absolute",
    bottom: 20,
    left: 45,
    right: 45,
    flexDirection: "row",
    justifyContent: "space-between",
    paddingTop: 6,
    borderTopWidth: 1,
    borderTopColor: "#E5E7EB",
  },

  pageFooterText: {
    fontSize: 7,
    color: "#6B7280",
  },
});

export default function PrescriptionPDF({
  appointment,
}: {
  appointment: Appointment;
}) {
  console.log("summary pdf view", appointment);

  const clinicLogo = appointment.clinic.document?.find(
    (doc) => doc.docType === "LOGO",
  );

  const medicines = appointment.consultations?.medicines ?? [];
  const tests = appointment.consultations?.tests ?? [];
  const treatments = appointment.consultations?.treatments ?? [];
  const followups = appointment.followup ?? [];
  const aptDate = formatDate(appointment.appointmentDate);
  const education = appointment.doctor.doctorEducations ?? [];

  return (
    <Document>
      <Page size="A4" style={styles.page}>
        <View style={styles.header}>
          <View style={styles.headerTop}>
            {/* LOGO */}
            <View style={styles.logoContainer}>
              {clinicLogo?.fileUrl && (
                <Image src={clinicLogo.fileUrl} style={styles.logo} />
              )}
            </View>

            {/* CLINIC DETAILS */}
            <View style={styles.clinicDetails}>
              <Text style={styles.clinicName}>
                {appointment.clinic.clinicName}
              </Text>

              <Text style={styles.clinicInfo}>
                {appointment.clinic.address}
              </Text>

              <Text style={styles.clinicInfo}>
                Phone: {appointment.clinic.clinicNumber}
              </Text>

              {/* {appointment.clinic.TESCode && (
                <Text style={styles.clinicInfo}>
                  T.E.S Code: {appointment.clinic.TESCode}
                </Text>
              )} */}
            </View>

            {/* TITLE */}
            {/* <View style={styles.prescriptionTitleContainer}>
              <Text style={styles.prescriptionTitle}>MEDICAL PRESCRIPTION</Text>

              <Text style={styles.prescriptionSubtitle}>
                Consultation Summary
              </Text>
            </View> */}
          </View>

          {/* DOCTOR INFORMATION */}
          {/* <View style={styles.doctorBar}>
            <Text style={styles.doctorInfo}>
              <Text style={styles.doctorName}>
                Dr. {appointment.doctor.name}
              </Text>
            </Text>

            {education.length > 0 && (
              <Text style={styles.educationContainer}>
                {education
                  .flatMap((e) => e.specialization ?? [])
                  .map((s) => s.specialization)
                  .join(" ● ")}
              </Text>
            )}

            <Text style={styles.doctorInfo}>Date: {aptDate}</Text>
          </View> */}

          <View style={styles.doctorBar}>
            {/* LEFT SIDE */}
            <View style={styles.doctorInfoContainer}>
              <Text style={styles.doctorName}>
                Dr. {appointment.doctor.name}
              </Text>

              {education.length > 0 && (
                <View style={styles.educationContainer}>
                  {education.map((education) => (
                    <View key={education.id}>
                      {education.degree?.name && (
                        <Text style={styles.degreeText}>
                          {education.degree.name}
                        </Text>
                      )}

                      {education.specialization &&
                        education.specialization.length > 0 && (
                          <View>
                            {education.specialization.map((spec, idx) => (
                              <Text key={idx} style={styles.specializationText}>
                                {spec.specialization}
                              </Text>
                            ))}
                          </View>
                        )}
                    </View>
                  ))}
                </View>
              )}
            </View>

            {/* RIGHT SIDE */}
            <View style={styles.dateContainer}>
              <Text style={styles.doctorDate}>Date: {aptDate}</Text>
            </View>
          </View>
        </View>

        <View style={styles.patientSection} wrap={false}>
          <View style={styles.patientHeader}>
            <Text style={styles.patientHeaderText}>PATIENT INFORMATION</Text>
          </View>

          <View style={styles.patientBody}>
            <View style={styles.patientRow}>
              <View style={styles.patientField}>
                <Text style={styles.patientLabel}>Name</Text>

                <Text style={styles.patientValue}>
                  {appointment.patient.fullName}
                </Text>
              </View>

              <View style={styles.patientField}>
                <Text style={styles.patientLabel}>Mobile</Text>

                <Text style={styles.patientValue}>
                  {appointment.patient.mobile}
                </Text>
              </View>
            </View>

            <View style={styles.patientRow}>
              <View style={styles.patientField}>
                <Text style={styles.patientLabel}>Gender</Text>

                <Text style={styles.patientValue}>
                  {appointment.patient.gender}
                </Text>
              </View>

              <View style={styles.patientField}>
                <Text style={styles.patientLabel}>Age</Text>

                <Text style={styles.patientValue}>
                  {appointment.patient.age} Years
                </Text>
              </View>
            </View>
          </View>
        </View>

        <View style={styles.sectionBox}>
          <View style={styles.sectionTitle}>
            <Text>PRESCRIPTION</Text>
          </View>

          <View style={styles.sectionContent}>
            <View style={styles.rxHeader}>
              <Text style={styles.rxSymbol}>Rx</Text>

              <Text style={styles.rxText}>Medication</Text>
            </View>

            {medicines.length > 0 ? (
              <View style={styles.table}>
                {/* TABLE HEADER */}
                <View style={styles.tableHeader}>
                  <Text
                    style={[
                      styles.cell,
                      styles.headerCell,
                      styles.centerCell,
                      { width: "5%" },
                    ]}
                  >
                    #
                  </Text>

                  <Text
                    style={[styles.cell, styles.headerCell, { width: "27%" }]}
                  >
                    MEDICINE
                  </Text>

                  <Text
                    style={[styles.cell, styles.headerCell, { width: "12%" }]}
                  >
                    DOSE
                  </Text>

                  <Text
                    style={[
                      styles.cell,
                      styles.headerCell,
                      styles.centerCell,
                      { width: "8%" },
                    ]}
                  >
                    M
                  </Text>

                  <Text
                    style={[
                      styles.cell,
                      styles.headerCell,
                      styles.centerCell,
                      { width: "8%" },
                    ]}
                  >
                    A
                  </Text>

                  <Text
                    style={[
                      styles.cell,
                      styles.headerCell,
                      styles.centerCell,
                      { width: "8%" },
                    ]}
                  >
                    N
                  </Text>

                  <Text
                    style={[styles.cell, styles.headerCell, { width: "10%" }]}
                  >
                    DAYS
                  </Text>

                  <Text
                    style={[styles.cell, styles.headerCell, { width: "22%" }]}
                  >
                    INSTRUCTIONS
                  </Text>
                </View>

                {/* TABLE ROWS */}
                {medicines.map((med, index) => {
                  const frequency =
                    med.frequency?.split(",").map((item) => item.trim()) ?? [];

                  const isLast = index === medicines.length - 1;

                  return (
                    <View
                      key={index}
                      style={isLast ? styles.lastTableRow : styles.tableRow}
                      wrap={false}
                    >
                      <Text
                        style={[
                          styles.cell,
                          styles.centerCell,
                          { width: "5%" },
                        ]}
                      >
                        {index + 1}
                      </Text>

                      <Text
                        style={[
                          styles.cell,
                          styles.medicineName,
                          { width: "27%" },
                        ]}
                      >
                        {med.medicine.name}
                      </Text>

                      <Text style={[styles.cell, { width: "12%" }]}>
                        {med.dosage}
                      </Text>

                      <Text
                        style={[
                          styles.cell,
                          styles.centerCell,
                          { width: "8%" },
                        ]}
                      >
                        {frequency.includes("Morning") ? "X" : "-"}
                      </Text>

                      <Text
                        style={[
                          styles.cell,
                          styles.centerCell,
                          { width: "8%" },
                        ]}
                      >
                        {frequency.includes("Afternoon") ? "X" : "-"}
                      </Text>

                      <Text
                        style={[
                          styles.cell,
                          styles.centerCell,
                          { width: "8%" },
                        ]}
                      >
                        {frequency.includes("Night") ? "X" : "-"}
                      </Text>

                      <Text style={[styles.cell, { width: "10%" }]}>
                        {med.duration}
                      </Text>

                      <Text style={[styles.cell, { width: "22%" }]}>
                        {med.instructions}
                      </Text>
                    </View>
                  );
                })}
              </View>
            ) : (
              <Text style={styles.bulletText}>No medicines prescribed.</Text>
            )}

            {/* FREQUENCY LEGEND */}
            {medicines.length > 0 && (
              <Text
                style={{
                  fontSize: 7,
                  color: "#6B7280",
                  marginTop: 7,
                }}
              >
                M = Morning A = Afternoon N = Night
              </Text>
            )}
          </View>
        </View>

        {tests.length > 0 && (
          <View style={styles.sectionBox} wrap={false}>
            <Text style={styles.sectionTitle}>INVESTIGATIONS / LAB TESTS</Text>

            <View style={styles.sectionContent}>
              {tests.map((item, index) => (
                <View key={index} style={styles.bulletRow}>
                  <Text style={styles.bullet}>•</Text>

                  <Text style={styles.bulletText}>{item.test.test_name}</Text>
                </View>
              ))}
            </View>
          </View>
        )}

        {treatments.length > 0 && (
          <View style={styles.sectionBox} wrap={false}>
            <Text style={styles.sectionTitle}>TREATMENT PLAN</Text>

            <View style={styles.sectionContent}>
              {treatments.map((item, index) => (
                <View key={index} style={styles.bulletRow}>
                  <Text style={styles.bullet}>•</Text>

                  <Text style={styles.bulletText}>{item.treatment.name}</Text>
                </View>
              ))}
            </View>
          </View>
        )}

        {followups.length > 0 && (
          <View style={styles.sectionBox} wrap={false}>
            <Text style={styles.sectionTitle}>FOLLOW-UP</Text>

            <View style={styles.sectionContent}>
              {followups.map((item, index) => (
                <View key={index} style={styles.followupRow}>
                  <Text style={styles.followupLabel}>Follow-up Visit</Text>

                  <Text style={styles.followupValue}>{item.followUpDate}</Text>
                </View>
              ))}
            </View>
          </View>
        )}

        <View style={styles.footer} wrap={false}>
          <Text style={styles.footerNote}>
            This prescription is issued based on the clinical consultation.
            Please follow the prescribed medication and dosage instructions
            carefully.
          </Text>

          <View style={styles.signatureContainer}>
            <View style={styles.signatureLine} />

            <Text style={styles.signatureDoctor}>
              Dr. {appointment.doctor.name}
            </Text>

            <Text style={styles.signatureTitle}>Authorized Signature</Text>
          </View>
        </View>

        <View style={styles.pageFooter} fixed>
          <Text style={styles.pageFooterText}>
            {appointment.clinic.clinicName}
          </Text>

          <Text
            style={styles.pageFooterText}
            render={({ pageNumber, totalPages }) =>
              `Page ${pageNumber} of ${totalPages}`
            }
          />
        </View>
      </Page>
    </Document>
  );
}
