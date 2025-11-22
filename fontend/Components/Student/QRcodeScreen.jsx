import React, { useState } from "react";
import { View, TextInput, TouchableOpacity, Text } from "react-native";
import QRCode from "react-native-qrcode-svg";

export default function QRcodeScreen() {
  const [input, setInput] = useState("sdsd");
  const [showQR, setShowQR] = useState(false);

  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#121212",
        paddingHorizontal: 20,
      }}
    >
      {/* Input Field */}
      {/* <TextInput
        value={input}
        placeholder="Enter data for QR code"
        onChangeText={(text) => {
          setInput(text);
          setShowQR(false);
        }}
        style={{
          width: "100%",
          padding: 12,
          borderWidth: 1,
          borderColor: "#555",
          borderRadius: 8,
          marginBottom: 20,
          color: "#fff",
          backgroundColor: "#1E1E1E",
        }}
        placeholderTextColor="#888"
      /> */}

      {/* Generate Button */}
      {/* <TouchableOpacity
        onPress={() => {
          if (!input.trim()) {
            alert("Please enter some text!");
            return;
          }
          setShowQR(true);
        }}
        style={{
          backgroundColor: "#FFD700",
          paddingVertical: 12,
          paddingHorizontal: 20,
          borderRadius: 8,
          marginBottom: 30,
        }}
      >
        <Text style={{ color: "#000", fontWeight: "bold", fontSize: 16 }}>
          Generate QR
        </Text>
      </TouchableOpacity> */}

      {/* QR Preview */}



      {input ? (
        <QRCode value={input} size={220} backgroundColor="#fff" />
      ) : (
        <Text style={{ color: "#888" }}>QR code will appear here</Text>
      )}

      <Text className="text-2xl text-white mt-5">Scan at college gate</Text>

    </View>
  );
}
