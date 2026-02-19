import React, { useState } from "react";
import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  Pressable,
  Platform,
} from "react-native";
import { Feather, Ionicons } from "@expo/vector-icons";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import Animated, { FadeInDown } from "react-native-reanimated";

import Colors from "@/constants/colors";
import { infoSections } from "@/constants/info";

function AccordionItem({
  section,
  index,
}: {
  section: (typeof infoSections)[0];
  index: number;
}) {
  const [expanded, setExpanded] = useState(index === 0);

  return (
    <Animated.View entering={FadeInDown.duration(400).delay(index * 80)}>
      <View style={styles.accordionItem}>
        <Pressable
          style={({ pressed }) => [
            styles.accordionHeader,
            { opacity: pressed ? 0.8 : 1 },
          ]}
          onPress={() => setExpanded(!expanded)}
        >
          <View style={styles.accordionHeaderLeft}>
            <View style={[styles.numberBadge, { backgroundColor: Colors.light.tint + "15" }]}>
              <Text style={[styles.numberText, { color: Colors.light.tint }]}>
                {index + 1}
              </Text>
            </View>
            <Text style={styles.accordionTitle}>{section.title}</Text>
          </View>
          <Feather
            name={expanded ? "chevron-up" : "chevron-down"}
            size={20}
            color={Colors.light.textSecondary}
          />
        </Pressable>
        {expanded && (
          <View style={styles.accordionContent}>
            <Text style={styles.accordionText}>{section.content}</Text>
          </View>
        )}
      </View>
    </Animated.View>
  );
}

export default function InfoScreen() {
  const insets = useSafeAreaInsets();
  const webTopInset = Platform.OS === "web" ? 67 : 0;

  return (
    <View style={[styles.container, { backgroundColor: Colors.light.background }]}>
      <ScrollView
        contentInsetAdjustmentBehavior="automatic"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[
          styles.scrollContent,
          {
            paddingTop: insets.top + webTopInset + 16,
            paddingBottom: 100,
          },
        ]}
      >
        <Animated.View entering={FadeInDown.duration(500)}>
          <View style={styles.headerSection}>
            <View style={styles.headerIconWrap}>
              <Ionicons name="document-text" size={28} color={Colors.light.tint} />
            </View>
            <Text style={styles.pageTitle}>Bilgilendirme</Text>
            <Text style={styles.pageSubtitle}>
              KOAH ve egzersiz programi hakkinda detayli bilgi
            </Text>
          </View>
        </Animated.View>

        <View style={styles.warningCard}>
          <View style={styles.warningIconWrap}>
            <Ionicons name="warning" size={22} color={Colors.light.warning} />
          </View>
          <View style={styles.warningContent}>
            <Text style={styles.warningTitle}>Onemli Uyari</Text>
            <Text style={styles.warningText}>
              Egzersizlere baslamadan once mutlaka doktorunuzla gorusun.
              Kendinizi zorlamayin ve belirtiler artarsa egzersizi durdurun.
            </Text>
          </View>
        </View>

        {infoSections.map((section, index) => (
          <AccordionItem key={section.id} section={section} index={index} />
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 20,
  },
  headerSection: {
    alignItems: "center",
    marginBottom: 24,
  },
  headerIconWrap: {
    width: 60,
    height: 60,
    borderRadius: 18,
    backgroundColor: Colors.light.tintLight,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 14,
  },
  pageTitle: {
    fontFamily: "Nunito_800ExtraBold",
    fontSize: 26,
    color: Colors.light.text,
    marginBottom: 6,
  },
  pageSubtitle: {
    fontFamily: "Nunito_400Regular",
    fontSize: 15,
    color: Colors.light.textSecondary,
    textAlign: "center",
    lineHeight: 22,
  },
  warningCard: {
    backgroundColor: "#FFF8E1",
    borderRadius: 16,
    padding: 16,
    flexDirection: "row",
    marginBottom: 24,
    borderWidth: 1,
    borderColor: "#FFE082",
  },
  warningIconWrap: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: "#FFF3C4",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
  },
  warningContent: {
    flex: 1,
  },
  warningTitle: {
    fontFamily: "Nunito_700Bold",
    fontSize: 15,
    color: "#B7791F",
    marginBottom: 4,
  },
  warningText: {
    fontFamily: "Nunito_400Regular",
    fontSize: 13,
    color: "#92600A",
    lineHeight: 20,
  },
  accordionItem: {
    backgroundColor: Colors.light.card,
    borderRadius: 16,
    marginBottom: 12,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 6,
    elevation: 1,
    overflow: "hidden",
  },
  accordionHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    padding: 16,
  },
  accordionHeaderLeft: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
    marginRight: 8,
  },
  numberBadge: {
    width: 32,
    height: 32,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
  },
  numberText: {
    fontFamily: "Nunito_700Bold",
    fontSize: 14,
  },
  accordionTitle: {
    fontFamily: "Nunito_700Bold",
    fontSize: 15,
    color: Colors.light.text,
    flex: 1,
  },
  accordionContent: {
    paddingHorizontal: 16,
    paddingBottom: 16,
    paddingTop: 0,
  },
  accordionText: {
    fontFamily: "Nunito_400Regular",
    fontSize: 14,
    color: Colors.light.textSecondary,
    lineHeight: 22,
  },
});
