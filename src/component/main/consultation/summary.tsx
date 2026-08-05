import { Document, Page, Text, View, StyleSheet } from "@react-pdf/renderer";
import type { Appointment } from "../../interfaces/summary";
import PaymentModal from "./paymentmodal";

const styles = StyleSheet.create({
  page: {
    padding: 30,
    fontSize: 10,
    fontFamily: "Helvetica",
    color: "#222",
    lineHeight: 1.5,
  },

  header: {
    alignItems: "center",
    borderBottom: "2 solid #000",
    paddingBottom: 10,
    marginBottom: 15,
  },

  clinicName: {
    fontSize: 22,
    fontWeight: "bold",
  },

  clinicInfo: {
    fontSize: 9,
    marginTop: 2,
    color: "#666",
  },

  title: {
    fontSize: 15,
    fontWeight: "bold",
    marginTop: 10,
  },

  infoContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 15,
  },

  infoBox: {
    width: "48%",
    border: "1 solid #DDD",
    padding: 8,
    borderRadius: 3,
  },

  section: {
    marginBottom: 15,
  },
  sectionBox: {
    border: "1 solid #D9D9D9",
    borderRadius: 4,
    padding: 8,
    marginBottom: 15,
  },

  bullet: {
    marginBottom: 4,
    marginLeft: 8,
  },

  centerCell: {
    textAlign: "center",
  },
  sectionTitle: {
    fontSize: 11,
    fontWeight: "bold",
    backgroundColor: "#F3F4F6",
    padding: 6,
    marginBottom: 8,
  },

  row: {
    flexDirection: "row",
    marginBottom: 4,
  },

  label: {
    width: 70,
    fontWeight: "bold",
  },

  value: {
    flex: 1,
  },

  symptom: {
    marginBottom: 3,
    marginLeft: 8,
  },

  table: {
    border: "1 solid #000",
  },

  tableHeader: {
    flexDirection: "row",
    backgroundColor: "#EFEFEF",
    borderBottom: "1 solid #000",
    fontWeight: "bold",
  },

  tableRow: {
    flexDirection: "row",
    borderBottom: "1 solid #DDD",
  },

  cell: {
    padding: 6,
    borderRight: "1 solid #DDD",
    fontSize: 9,
  },

  footer: {
    marginTop: 50,
    alignItems: "flex-end",
  },

  signature: {
    marginTop: 40,
    borderTop: "1 solid #000",
    width: 180,
    textAlign: "center",
    paddingTop: 5,
  },
});

export default function PrescriptionPDF({
  appointment,
}: {
  appointment: Appointment;
}) {
  return (
    <>
      <Document>
        <Page size="A4" style={styles.page}>
          {/* HEADER */}

          <View style={styles.header}>
            <Text style={styles.clinicName}>
              {appointment.clinic.clinicName}
            </Text>

            <Text style={styles.clinicInfo}>{appointment.clinic.address}</Text>

            <Text style={styles.clinicInfo}>
              Phone : {appointment.clinic.clinicNumber}
            </Text>

            <Text style={styles.title}>MEDICAL PRESCRIPTION</Text>
          </View>

          {/* PATIENT + DOCTOR */}

          <View style={styles.infoContainer}>
            <View style={styles.infoBox}>
              <Text style={{ fontWeight: "bold", marginBottom: 5 }}>
                Patient Details
              </Text>

              <View style={styles.row}>
                <Text style={styles.label}>Name</Text>
                <Text>{appointment.patient.fullName}</Text>
              </View>

              <View style={styles.row}>
                <Text style={styles.label}>Mobile</Text>
                <Text>{appointment.patient.mobile}</Text>
              </View>

              <View style={styles.row}>
                <Text style={styles.label}>Gender</Text>
                <Text>{appointment.patient.gender}</Text>
              </View>

              <View style={styles.row}>
                <Text style={styles.label}>Age</Text>
                <Text>{appointment.patient.age} Years</Text>
              </View>
            </View>

            <View style={styles.infoBox}>
              <Text style={{ fontWeight: "bold", marginBottom: 5 }}>
                Doctor Details
              </Text>

              <View style={styles.row}>
                <Text style={styles.label}>Doctor</Text>
                <Text>Dr. {appointment.doctor.name}</Text>
              </View>

              <View style={styles.row}>
                <Text style={styles.label}>Date</Text>
                <Text>{appointment.appointmentDate}</Text>
              </View>
            </View>
          </View>

          {/* MEDICINES */}

          <View style={styles.sectionBox}>
            <Text style={styles.sectionTitle}>Medicines</Text>

            <View style={styles.table}>
              <View style={styles.tableHeader}>
                <Text style={[styles.cell, { width: "5%" }]}>#</Text>
                <Text style={[styles.cell, { width: "30%" }]}>Medicine</Text>
                <Text style={[styles.cell, { width: "12%" }]}>Dose</Text>
                <Text style={[styles.cell, styles.centerCell, { width: "8%" }]}>
                  M
                </Text>
                <Text style={[styles.cell, styles.centerCell, { width: "8%" }]}>
                  A
                </Text>
                <Text style={[styles.cell, styles.centerCell, { width: "8%" }]}>
                  N
                </Text>
                <Text style={[styles.cell, { width: "10%" }]}>Days</Text>
                <Text style={[styles.cell, { width: "19%" }]}>Frequncy</Text>
              </View>
              {appointment.consultations?.medicines.map((med, index) => {
                const frequency =
                  med.frequency?.split(",").map((i) => i.trim()) ?? [];

                return (
                  <View key={index} style={styles.tableRow}>
                    <Text style={[styles.cell, { width: "5%" }]}>
                      {index + 1}
                    </Text>

                    <Text style={[styles.cell, { width: "30%" }]}>
                      {med.medicine.name}
                    </Text>

                    <Text style={[styles.cell, { width: "12%" }]}>
                      {med.dosage}
                    </Text>

                    <Text style={[styles.cell, { width: "8%" }]}>
                      {frequency.includes("Morning") ? "✔" : "-"}
                    </Text>

                    <Text style={[styles.cell, { width: "8%" }]}>
                      {frequency.includes("Afternoon") ? "✔" : "-"}
                    </Text>

                    <Text style={[styles.cell, { width: "8%" }]}>
                      {frequency.includes("Night") ? "✔" : "-"}
                    </Text>

                    <Text style={[styles.cell, { width: "10%" }]}>
                      {med.duration}
                    </Text>

                    <Text style={[styles.cell, { width: "19%" }]}>
                      {med.instructions}
                    </Text>
                  </View>
                );
              })}
            </View>
          </View>

          {/* TESTS */}

          {appointment.consultations?.tests?.length ? (
            <View style={styles.sectionBox}>
              <Text style={styles.sectionTitle}>Lab Test</Text>

              {appointment.consultations.tests.map((item, index) => (
                <Text key={index} style={styles.bullet}>
                  • {item.test.test_name}
                </Text>
              ))}
            </View>
          ) : null}

          {/* TREATMENTS */}

          {appointment.consultations?.treatments?.length ? (
            <View style={styles.sectionBox}>
              <Text style={styles.sectionTitle}>Treatment Plan</Text>

              {appointment.consultations.treatments.map((item, index) => (
                <Text key={index} style={styles.bullet}>
                  • {item.treatment.name}
                </Text>
              ))}
            </View>
          ) : null}
          {/* FOLLOWUP */}

          {appointment.followup.length > 0 && (
            <View style={styles.sectionBox}>
              <Text style={styles.sectionTitle}>Follow-up</Text>

              {appointment.followup.map((item, index) => (
                <Text key={index}>Follow-up Visit: {item.followUpDate}</Text>
              ))}
            </View>
          )}

          {/* SIGN */}

          <View style={styles.footer}>
            <View style={{ width: 220, alignItems: "center" }}>
              <View
                style={{
                  borderTop: "1 solid #000",
                  width: "100%",
                  marginBottom: 5,
                }}
              />
              <Text style={{ fontWeight: "bold" }}>
                Dr. {appointment.doctor.name}
              </Text>

              <Text style={{ fontSize: 8 }}>
                Authorized Medical Practitioner
              </Text>
            </View>
          </View>
        </Page>
      </Document>
    </>
  );
}
