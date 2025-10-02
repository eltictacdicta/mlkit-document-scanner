import { launchDocumentScannerAsync, ResultFormatOptions } from "@infinitered/react-native-mlkit-document-scanner";
import { Button, View } from "react-native";

export default function HomeScreen() {
  return (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
      <Button
        title="Scan Document"
        onPress={async () => {
          try {
            const result = await launchDocumentScannerAsync({
              pageLimit: 1,
              galleryImportAllowed: false,
              resultFormats: ResultFormatOptions.ALL,
            });

            console.log("Scan result:", result);
          } catch (e) {
            console.error("Scanner error:", e);
          }
        }}
      />
    </View>
  );
}
