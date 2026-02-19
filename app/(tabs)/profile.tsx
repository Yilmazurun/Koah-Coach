import React, { useEffect, useState, useCallback } from "react";
import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  Pressable,
  Platform,
  Alert,
  ActivityIndicator,
} from "react-native";
import { Feather, Ionicons } from "@expo/vector-icons";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { LinearGradient } from "expo-linear-gradient";
import * as Haptics from "expo-haptics";
import AsyncStorage from "@react-native-async-storage/async-storage";
import Animated, { FadeInDown } from "react-native-reanimated";
import { useFocusEffect } from "expo-router";

import Colors from "@/constants/colors";
import { exercises } from "@/constants/exercises";

export default function ProfileScreen() {
  const insets = useSafeAreaInsets();
  const [completedExercises, setCompletedExercises] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);
  const webTopInset = Platform.OS === "web" ? 67 : 0;

  const loadData = async () => {
    try {
      const data = await AsyncStorage.getItem("completedExercises");
      if (data) {
        setCompletedExercises(JSON.parse(data));
      }
    } catch (e) {
      console.log(e);
    } finally {
      setLoading(false);
    }
  };

  useFocusEffect(
    useCallback(() => {
      loadData();
    }, [])
  );

  const doReset = async () => {
    if (Platform.OS !== "web") {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
    }
    await AsyncStorage.removeItem("completedExercises");
    setCompletedExercises([]);
  };

  const handleReset = () => {
    if (Platform.OS === "web") {
      const confirmed = window.confirm(
        "Tum ilerlemenizi sifirlamak istediginize emin misiniz?"
      );
      if (confirmed) {
        doReset();
      }
      return;
    }
    Alert.alert(
      "Sifirla",
      "Tum ilerlemenizi sifirlamak istediginize emin misiniz?",
      [
        { text: "Iptal", style: "cancel" },
        {
          text: "Sifirla",
          style: "destructive",
          onPress: doReset,
        },
      ]
    );
  };

  const totalExercises = exercises.length;
  const completedCount = completedExercises.length;
  const progressPercent = totalExercises > 0 ? (completedCount / totalExercises) * 100 : 0;

  const breathingCompleted = completedExercises.filter((id) =>
    exercises.find((e) => e.id === id && e.categoryId === "breathing")
  ).length;
  const warmupCompleted = completedExercises.filter((id) =>
    exercises.find((e) => e.id === id && e.categoryId === "warmup")
  ).length;
  const strengthCompleted = completedExercises.filter((id) =>
    exercises.find((e) => e.id === id && e.categoryId === "strength")
  ).length;

  if (loading) {
    return (
      <View style={[styles.loadingContainer, { backgroundColor: Colors.light.background }]}>
        <ActivityIndicator size="large" color={Colors.light.tint} />
      </View>
    );
  }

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
          <LinearGradient
            colors={["#0D9F61", "#0A8F6C"]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.profileCard}
          >
            <View style={styles.avatarWrap}>
              <Ionicons name="person" size={36} color={Colors.light.tint} />
            </View>
            <Text style={styles.profileName}>KOAH Hastasi</Text>
            <Text style={styles.profileSub}>Egzersiz Takibi</Text>

            <View style={styles.progressSection}>
              <View style={styles.progressBar}>
                <View
                  style={[styles.progressFill, { width: `${progressPercent}%` }]}
                />
              </View>
              <Text style={styles.progressText}>
                %{Math.round(progressPercent)} tamamlandi
              </Text>
            </View>
          </LinearGradient>
        </Animated.View>

        <Text style={styles.sectionTitle}>Istatistikler</Text>

        <View style={styles.statsGrid}>
          <StatCard
            icon="leaf"
            label="Nefes"
            value={`${breathingCompleted}/4`}
            color="#0D9F61"
            index={0}
          />
          <StatCard
            icon="flame"
            label="Isinma"
            value={`${warmupCompleted}/3`}
            color="#3498DB"
            index={1}
          />
          <StatCard
            icon="barbell"
            label="Guc"
            value={`${strengthCompleted}/3`}
            color="#E85D4A"
            index={2}
          />
          <StatCard
            icon="checkmark-done"
            label="Toplam"
            value={`${completedCount}/${totalExercises}`}
            color="#9B59B6"
            index={3}
          />
        </View>

        <Text style={styles.sectionTitle}>Ayarlar</Text>

        <Pressable
          style={({ pressed }) => [
            styles.settingItem,
            { opacity: pressed ? 0.7 : 1 },
          ]}
          onPress={handleReset}
        >
          <View style={[styles.settingIconWrap, { backgroundColor: "#FDECEA" }]}>
            <Ionicons name="refresh" size={20} color={Colors.light.danger} />
          </View>
          <View style={styles.settingInfo}>
            <Text style={styles.settingTitle}>Ilerlemeyi Sifirla</Text>
            <Text style={styles.settingDesc}>
              Tamamlanan egzersizleri sifirla
            </Text>
          </View>
          <Feather name="chevron-right" size={18} color={Colors.light.tabIconDefault} />
        </Pressable>

        <View style={styles.infoBox}>
          <Ionicons name="heart" size={18} color={Colors.light.tint} />
          <Text style={styles.infoBoxText}>
            Duzenli egzersiz sagliginiz icin cok onemlidir. Her gun biraz daha
            fazla hareket edin.
          </Text>
        </View>
      </ScrollView>
    </View>
  );
}

function StatCard({
  icon,
  label,
  value,
  color,
  index,
}: {
  icon: string;
  label: string;
  value: string;
  color: string;
  index: number;
}) {
  return (
    <Animated.View
      entering={FadeInDown.duration(400).delay(index * 80)}
      style={styles.statCard}
    >
      <View style={[styles.statIconWrap, { backgroundColor: color + "15" }]}>
        <Ionicons name={icon as any} size={22} color={color} />
      </View>
      <Text style={styles.statValue}>{value}</Text>
      <Text style={styles.statLabel}>{label}</Text>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  scrollContent: {
    paddingHorizontal: 20,
  },
  profileCard: {
    borderRadius: 20,
    padding: 24,
    alignItems: "center",
    marginBottom: 24,
  },
  avatarWrap: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: "rgba(255,255,255,0.95)",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 12,
  },
  profileName: {
    fontFamily: "Nunito_800ExtraBold",
    fontSize: 22,
    color: "#FFFFFF",
  },
  profileSub: {
    fontFamily: "Nunito_400Regular",
    fontSize: 14,
    color: "rgba(255,255,255,0.8)",
    marginTop: 4,
  },
  progressSection: {
    width: "100%",
    marginTop: 20,
  },
  progressBar: {
    height: 8,
    backgroundColor: "rgba(255,255,255,0.2)",
    borderRadius: 4,
    overflow: "hidden",
  },
  progressFill: {
    height: "100%",
    backgroundColor: "#FFFFFF",
    borderRadius: 4,
  },
  progressText: {
    fontFamily: "Nunito_600SemiBold",
    fontSize: 13,
    color: "rgba(255,255,255,0.9)",
    marginTop: 8,
    textAlign: "center",
  },
  sectionTitle: {
    fontFamily: "Nunito_700Bold",
    fontSize: 20,
    color: Colors.light.text,
    marginBottom: 16,
  },
  statsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 12,
    marginBottom: 24,
  },
  statCard: {
    width: "47%",
    backgroundColor: Colors.light.card,
    borderRadius: 16,
    padding: 16,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 6,
    elevation: 1,
  },
  statIconWrap: {
    width: 44,
    height: 44,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 10,
  },
  statValue: {
    fontFamily: "Nunito_800ExtraBold",
    fontSize: 20,
    color: Colors.light.text,
  },
  statLabel: {
    fontFamily: "Nunito_400Regular",
    fontSize: 13,
    color: Colors.light.textSecondary,
    marginTop: 2,
  },
  settingItem: {
    backgroundColor: Colors.light.card,
    borderRadius: 16,
    padding: 16,
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 6,
    elevation: 1,
  },
  settingIconWrap: {
    width: 42,
    height: 42,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
  },
  settingInfo: {
    flex: 1,
  },
  settingTitle: {
    fontFamily: "Nunito_700Bold",
    fontSize: 15,
    color: Colors.light.text,
  },
  settingDesc: {
    fontFamily: "Nunito_400Regular",
    fontSize: 13,
    color: Colors.light.textSecondary,
    marginTop: 2,
  },
  infoBox: {
    flexDirection: "row",
    backgroundColor: Colors.light.tintLight,
    borderRadius: 14,
    padding: 16,
    alignItems: "flex-start",
    gap: 10,
  },
  infoBoxText: {
    fontFamily: "Nunito_400Regular",
    fontSize: 13,
    color: Colors.light.tintDark,
    flex: 1,
    lineHeight: 20,
  },
});
