import { AppText } from "@/components/AppText";
import { Button } from "@/components/Button";
import { useRouter } from "expo-router";
import { View } from "react-native";

export default function Nested2Screen() {
  const router = useRouter();
  return (
    <View className="justify-center flex-1 p-4">
      <AppText center>Nested 2 Screen</AppText>
        <Button title="Dismiss" theme="secondary" onPress={()=>router.dismiss()} />
    </View>
  );
}
