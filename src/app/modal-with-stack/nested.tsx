import { AppText } from "@/components/AppText";
import { Button } from "@/components/Button";
import { Link } from "expo-router";
import { View } from "react-native";

export default function NestedScreen() {
  return (
    <View className="justify-center flex-1 p-4">
      <AppText center>Nested Screen</AppText>
            <Link href="/modal-with-stack/nested2" push asChild>
              <Button title="Push to /modal-with-stack/nested2" theme="secondary" />
            </Link>
    </View>
  );
}
