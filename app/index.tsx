import React, { useState } from "react";

import { StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";
const SERVER_URL = "https://roperez-class-manager-server.vercel.app/users"

// VARIABLES
export default function Index() {

  const [lastName, setLastName] = useState(``); 
  const [firstName, setFirstName] = useState(``);
  const [section, setSection] = useState(``); 
  // const [section, setSection] = useState("Bsit4b"); 
  const [status, setStatus] = useState(``);
  const [message, setMessage] = useState(``)

  
  // const sendToServer = async (attendanceStatus: string) => {
  //   if (!firstName.trim() || !lastName.trim()) {
  //     Alert.alert("Error", "Please enter both first name and last name");
  //     return;
  //   }

  //   try {
  //     const response = await fetch('http://localhost:3000/users', {
      //   method: 'POST',
      //   headers: {
      //     'Content-Type': 'application/json',
      //   },
      //   body: JSON.stringify({
      //     firstName: firstName.trim(),
      //     lastName: lastName.trim(),
      //     section: section,
      //     status: attendanceStatus
      //   })
      // });

  //     const data = await response.json();
      
  //     if (response.ok) {
  //       Alert.alert("Success", data.message);
  //       // Clear the form
        // setFirstName("");
        // setLastName("");
        // setStatus("");
  //     } else {
  //       Alert.alert("Error", data.error || "Failed to update attendance");
  //     }
  //   } catch (error) {
  //     console.error('Error sending data:', error);
  //     Alert.alert("Error", "Failed to connect to server. Make sure your server is running.");
  //   }
  // };

  const handlePresent = async () => {
    setMessage("Present")
    // sendToServer("present");
    try {
      const response = await fetch(SERVER_URL,{
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          lastName: lastName,
          firstName: firstName,
          section: section,
          status: "Present",
        }),
      });
      if (!response.ok) {
        throw new Error("Server Not responding");
        }
        const result = await response.json();
        setMessage("Attendance is Submitted")
        setFirstName("");
        setLastName("");
        setStatus("");

    }
    catch(error) {
      console.error(error);
      setMessage(`Server Error or Connection Failed.`);
    }
  };

  const handleAbsent = () => {
        setMessage("Absent")

    // sendToServer("absent");

  };
 
  return (
    <View style={styles.container}>
      {/* First Name */}
      <View style={styles.inputGroup}>
        <Text style={styles.label}>Last Name:</Text>
        <TextInput
          placeholder="Enter last name"
          placeholderTextColor="#999"
          style={styles.textbox}
          value={lastName}
          onChangeText={setLastName}
        />
      </View>

      {/* Last Name */}
      <View style={styles.inputGroup}>
        <Text style={styles.label}>First Name:</Text>
        <TextInput
          placeholder="Enter first name"
          placeholderTextColor="#999"
          style={styles.textbox}
          value={firstName}
          onChangeText={setFirstName}
        />
      </View>

      {/* Section */}
      <View style={styles.inputGroup}>
        <Text style={styles.label}>Section:</Text>
        <TextInput
          placeholder="Enter section (e.g., Bsit4b)"
          placeholderTextColor="#999"
          style={styles.textbox}
          value={section}
          onChangeText={setSection}
        />
      </View>
      <Text style={[
          styles.message,
          { color: message.includes("Submitted") ? "#4CAF50" : 
                  message.includes("Error") ? "#E57373" : "#555" }
        ]}
      >
        {message}
      </Text>

      {/* Buttons */}
      <View style={styles.buttonGroup}>
        <TouchableOpacity style={styles.buttonPresent} onPress={handlePresent}>
          <Text style={styles.buttonText}>Present</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.buttonAbsent} onPress={handleAbsent}>
          <Text style={styles.buttonText}>Absent</Text>
        </TouchableOpacity>
        
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    paddingHorizontal: 20,
    backgroundColor: "#faf7f5", 
  },
  inputGroup: {
    marginBottom: 20,
  },
  label: {
    marginBottom: 6,
    fontSize: 15,
    color: "#555", 
  },
  textbox: {
    borderWidth: 1,
    borderColor: "#ddd", 
    backgroundColor: "#fff",
    color: "#333",
    padding: 12,
    borderRadius: 10,
    fontSize: 16,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 3,
    shadowOffset: { width: 0, height: 1 },
  },
  message: {
    marginTop: 10,
    fontSize: 14,
    textAlign: "center",
    fontStyle: "italic",
  },
  buttonGroup: {
    flexDirection: "row",
    justifyContent: "center",
    gap: 20,
    marginTop: 30,
  },
  buttonPresent: {
    flex: 1,
    padding: 12,
    backgroundColor: "#4CAF50", 
    borderRadius: 12,
    alignItems: "center",
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
  },
  buttonAbsent: {
    flex: 1,
    padding: 12,
    backgroundColor: "#E57373", 
    borderRadius: 12,
    alignItems: "center",
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
  },
  buttonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
});
// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     justifyContent: "center",
//     paddingHorizontal: 20,
//     backgroundColor: "#f3e5f5", 
//   },
//   inputGroup: {
//     marginBottom: 20,
//   },
//   label: {
//     marginBottom: 6,
//     fontSize: 15,
//     color: "#333", 
//   },
//   textbox: {
//     borderWidth: 1,
//     borderColor: "#ddd", 
//     backgroundColor: "#fff",
//     color: "#333",
//     padding: 12,
//     borderRadius: 8,
//     fontSize: 16,
//   },
//   textboxFocused: {
//     borderColor: "#673AB7", 
//   },
//   message: {
//     marginTop: 10,
//     fontSize: 14,
//     textAlign: "center",
//     fontStyle: "italic",
//   },
//   buttonGroup: {
//     flexDirection: "row",
//     justifyContent: "center",
//     gap: 20,
//     marginTop: 30,
//   },
//   buttonPresent: {
//     flex: 1,
//     padding: 12,
//     backgroundColor: "#673AB7", 
//     borderRadius: 10,
//     alignItems: "center",
//   },
//   buttonAbsent: {
//     flex: 1,
//     padding: 12,
//     backgroundColor: "#E53935", 
//     borderRadius: 10,
//     alignItems: "center",
//   },
//   buttonText: {
//     color: "#fff",
//     fontSize: 16,
//     fontWeight: "600",
//   },
// });
