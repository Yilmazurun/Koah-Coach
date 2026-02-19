import React, { useCallback, useState } from "react";
import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  Pressable,
  Platform,
  Alert,
  Modal,
  ActivityIndicator,
} from "react-native";
import { router, useLocalSearchParams, useFocusEffect } from "expo-router";
import { Feather, Ionicons } from "@expo/vector-icons";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { LinearGradient } from "expo-linear-gradient";
import * as Haptics from "expo-haptics";
import AsyncStorage from "@react-native-async-storage/async-storage";
import Animated, { FadeInDown, FadeInUp } from "react-native-reanimated";

import Colors from "@/constants/colors";
import { getExerciseById, getCategoryById } from "@/constants/exercises";

export default function ExerciseDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const insets = useSafeAreaInsets();
  const [isCompleted, setIsCompleted] = useState(false);
  const [showWarningModal, setShowWarningModal] = useState(false);
  const [loading, setLoading] = useState(true);
  const webTopInset = Platform.OS === "web" ? 67 : 0;

  const exercise = getExerciseById(id);
  const category = exercise ? getCategoryById(exercise.categoryId) : undefined;

  useFocusEffect(
    useCallback(() => {
      checkCompleted();
    }, [id])
  );

  const checkCompleted = async () => {
    try {
      const data = await AsyncStorage.getItem("completedExercises");
      if (data) {
        const parsed: string[] = JSON.parse(data);
        setIsCompleted(parsed.includes(id));
      }
    } catch (e) {
      console.log(e);
    } finally {
      setLoading(false);
    }
  };

  const toggleCompleted = async () => {
    try {
      if (Platform.OS !== "web") {
        Haptics.notificationAsync(
          isCompleted
            ? Haptics.NotificationFeedbackType.Warning
            : Haptics.NotificationFeedbackType.Success
        );
      }

      const data = await AsyncStorage.getItem("completedExercises");
      let list: string[] = data ? JSON.parse(data) : [];

      if (isCompleted) {
        list = list.filter((eid) => eid !== id);
      } else {
        list.push(id);
      }

      await AsyncStorage.setItem("completedExercises", JSON.stringify(list));
      setIsCompleted(!isCompleted);
    } catch (e) {
      console.log(e);
    }
  };

  if (!exercise) {
    return (
      <View style={styles.errorContainer}>
        <Ionicons name="alert-circle" size={48} color={Colors.light.danger} />
        <Text style={styles.errorText}>Egzersiz bulunamadi</Text>
        <Pressable style={styles.retryButton} onPress={() => router.back()}>
          <Text style={styles.retryText}>Geri Don</Text>
        </Pressable>
      </View>
    );
  }

  const difficultyColor =
    exercise.difficulty === "Kolay"
      ? "#0D9F61"
      : exercise.difficulty === "Orta"
      ? "#F5A623"
      : "#E85D4A";
  const categoryColor = category?.color || Colors.light.tint;

  return (
    <View style={[styles.container, { backgroundColor: Colors.light.background }]}>
      <View
        style={[
          styles.header,
          { paddingTop: insets.top + webTopInset + 8 },
        ]}
      >
        <Pressable
          style={({ pressed }) => [
            styles.backButton,
            { opacity: pressed ? 0.6 : 1 },
          ]}
          onPress={() => router.back()}
        >
          <Feather name="arrow-left" size={22} color={Colors.light.text} />
        </Pressable>
        <Text style={styles.headerTitle} numberOfLines={1}>
          Egzersiz Detayi
        </Text>
        <Pressable
          style={({ pressed }) => [
            styles.backButton,
            { opacity: pressed ? 0.6 : 1 },
          ]}
          onPress={() => setShowWarningModal(true)}
        >
          <Ionicons name="warning-outline" size={22} color={Colors.light.warning} />
        </Pressable>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[
          styles.scrollContent,
          { paddingBottom: insets.bottom + 100 },
        ]}
      >
        {loading ? (
          <ActivityIndicator
            size="large"
            color={Colors.light.tint}
            style={{ marginTop: 40 }}
          />
        ) : (
          <>
            <Animated.View entering={FadeInDown.duration(500)}>
              <LinearGradient
                colors={[categoryColor, categoryColor + "CC"]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={styles.exerciseHeader}
              >
                <View style={styles.exerciseIconWrap}>
                  <Feather
                    name={category?.icon as any || "activity"}
                    size={36}
                    color="#FFFFFF"
                  />
                </View>
                <Text style={styles.exerciseName}>{exercise.title}</Text>
                <View style={styles.metaRow}>
                  <View style={styles.metaBadge}>
                    <Feather name="clock" size={14} color="#FFFFFF" />
                    <Text style={styles.metaBadgeText}>{exercise.duration}</Text>
                  </View>
                  <View
                    style={[
                      styles.metaBadge,
                      { backgroundColor: "rgba(255,255,255,0.25)" },
                    ]}
                  >
                    <Text style={styles.metaBadgeText}>
                      {exercise.difficulty}
                    </Text>
                  </View>
                  {isCompleted && (
                    <View
                      style={[
                        styles.metaBadge,
                        { backgroundColor: "rgba(255,255,255,0.3)" },
                      ]}
                    >
                      <Ionicons name="checkmark" size={14} color="#FFFFFF" />
                      <Text style={styles.metaBadgeText}>Tamamlandi</Text>
                    </View>
                  )}
                </View>
              </LinearGradient>
            </Animated.View>

            <Animated.View entering={FadeInDown.duration(500).delay(100)}>
              <View style={styles.section}>
                <Text style={styles.sectionTitle}>Aciklama</Text>
                <Text style={styles.descriptionText}>{exercise.description}</Text>
              </View>
            </Animated.View>

            <Animated.View entering={FadeInDown.duration(500).delay(200)}>
              <View style={styles.section}>
                <Text style={styles.sectionTitle}>Nasil Yapilir?</Text>
                {exercise.steps.map((step, index) => (
                  <StepItem key={index} step={step} index={index} />
                ))}
              </View>
            </Animated.View>

            {exercise.warnings.length > 0 && (
              <Animated.View entering={FadeInDown.duration(500).delay(300)}>
                <View style={styles.warningSection}>
                  <View style={styles.warningSectionHeader}>
                    <Ionicons name="warning" size={20} color={Colors.light.warning} />
                    <Text style={styles.warningSectionTitle}>Dikkat!</Text>
                  </View>
                  {exercise.warnings.map((warning, index) => (
                    <View key={index} style={styles.warningItem}>
                      <View style={styles.warningDot} />
                      <Text style={styles.warningItemText}>{warning}</Text>
                    </View>
                  ))}
                </View>
              </Animated.View>
            )}

            <Animated.View entering={FadeInUp.duration(500).delay(400)}>
              <Pressable
                style={({ pressed }) => [
                  styles.completeButton,
                  {
                    backgroundColor: isCompleted ? Colors.light.surfaceSecondary : categoryColor,
                    transform: [{ scale: pressed ? 0.97 : 1 }],
                  },
                ]}
                onPress={toggleCompleted}
              >
                <Ionicons
                  name={isCompleted ? "close-circle" : "checkmark-circle"}
                  size={22}
                  color={isCompleted ? Colors.light.textSecondary : "#FFFFFF"}
                />
                <Text
                  style={[
                    styles.completeButtonText,
                    {
                      color: isCompleted ? Colors.light.textSecondary : "#FFFFFF",
                    },
                  ]}
                >
                  {isCompleted ? "Tamamlanmadi Olarak Isaretle" : "Egzersizi Tamamladim"}
                </Text>
              </Pressable>
            </Animated.View>
          </>
        )}
      </ScrollView>

      <Modal
        visible={showWarningModal}
        transparent
        animationType="fade"
        onRequestClose={() => setShowWarningModal(false)}
      >
        <Pressable
          style={styles.modalOverlay}
          onPress={() => setShowWarningModal(false)}
        >
          <Pressable style={styles.modalContent} onPress={() => {}}>
            <View style={styles.modalIcon}>
              <Ionicons name="warning" size={40} color={Colors.light.warning} />
            </View>
            <Text style={styles.modalTitle}>Uyari</Text>
            <Text style={styles.modalText}>
              Egzersiz yaparken kendinizi zorlamamaya ozen gosterin. Nefes
              darligi, gogus agrisi veya bas donmesi gibi belirtiler olursa
              egzersizi hemen durdurun ve dinlenin.{"\n\n"}Egzersizlere
              baslamadan once mutlaka doktorunuzla gorusun.
            </Text>
            <Pressable
              style={({ pressed }) => [
                styles.modalButton,
                { opacity: pressed ? 0.8 : 1 },
              ]}
              onPress={() => setShowWarningModal(false)}
            >
              <Text style={styles.modalButtonText}>Anladim</Text>
            </Pressable>
          </Pressable>
        </Pressable>
      </Modal>
    </View>
  );
}

function StepItem({ step, index }: { step: string; index: number }) {
  return (
    <View style={styles.stepItem}>
      <View style={styles.stepNumberWrap}>
        <Text style={styles.stepNumber}>{index + 1}</Text>
      </View>
      <Text style={styles.stepText}>{step}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    paddingBottom: 12,
    backgroundColor: Colors.light.background,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: Colors.light.card,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06,
    shadowRadius: 4,
    elevation: 1,
  },
  headerTitle: {
    fontFamily: "Nunito_700Bold",
    fontSize: 18,
    color: Colors.light.text,
    flex: 1,
    textAlign: "center",
  },
  scrollContent: {
    paddingHorizontal: 20,
  },
  exerciseHeader: {
    borderRadius: 20,
    padding: 28,
    alignItems: "center",
    marginBottom: 24,
  },
  exerciseIconWrap: {
    width: 72,
    height: 72,
    borderRadius: 22,
    backgroundColor: "rgba(255,255,255,0.2)",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 16,
  },
  exerciseName: {
    fontFamily: "Nunito_800ExtraBold",
    fontSize: 22,
    color: "#FFFFFF",
    textAlign: "center",
    marginBottom: 12,
  },
  metaRow: {
    flexDirection: "row",
    gap: 8,
    flexWrap: "wrap",
    justifyContent: "center",
  },
  metaBadge: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "rgba(255,255,255,0.2)",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 10,
    gap: 4,
  },
  metaBadgeText: {
    fontFamily: "Nunito_600SemiBold",
    fontSize: 13,
    color: "#FFFFFF",
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontFamily: "Nunito_700Bold",
    fontSize: 18,
    color: Colors.light.text,
    marginBottom: 12,
  },
  descriptionText: {
    fontFamily: "Nunito_400Regular",
    fontSize: 15,
    color: Colors.light.textSecondary,
    lineHeight: 24,
  },
  stepItem: {
    flexDirection: "row",
    alignItems: "flex-start",
    marginBottom: 12,
    backgroundColor: Colors.light.card,
    borderRadius: 14,
    padding: 14,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.03,
    shadowRadius: 4,
    elevation: 1,
  },
  stepNumberWrap: {
    width: 30,
    height: 30,
    borderRadius: 10,
    backgroundColor: Colors.light.tintLight,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
  },
  stepNumber: {
    fontFamily: "Nunito_800ExtraBold",
    fontSize: 14,
    color: Colors.light.tint,
  },
  stepText: {
    fontFamily: "Nunito_400Regular",
    fontSize: 14,
    color: Colors.light.text,
    flex: 1,
    lineHeight: 21,
  },
  warningSection: {
    backgroundColor: "#FFF8E1",
    borderRadius: 16,
    padding: 16,
    marginBottom: 24,
    borderWidth: 1,
    borderColor: "#FFE082",
  },
  warningSectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginBottom: 12,
  },
  warningSectionTitle: {
    fontFamily: "Nunito_700Bold",
    fontSize: 16,
    color: "#B7791F",
  },
  warningItem: {
    flexDirection: "row",
    alignItems: "flex-start",
    marginBottom: 8,
    gap: 8,
  },
  warningDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: "#F5A623",
    marginTop: 7,
  },
  warningItemText: {
    fontFamily: "Nunito_400Regular",
    fontSize: 13,
    color: "#92600A",
    flex: 1,
    lineHeight: 20,
  },
  completeButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 16,
    paddingVertical: 16,
    gap: 8,
    marginBottom: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 3,
  },
  completeButtonText: {
    fontFamily: "Nunito_700Bold",
    fontSize: 16,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "center",
    alignItems: "center",
    padding: 30,
  },
  modalContent: {
    backgroundColor: "#FFFFFF",
    borderRadius: 24,
    padding: 28,
    width: "100%",
    maxWidth: 360,
    alignItems: "center",
  },
  modalIcon: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: "#FFF8E1",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 16,
  },
  modalTitle: {
    fontFamily: "Nunito_800ExtraBold",
    fontSize: 22,
    color: Colors.light.text,
    marginBottom: 12,
  },
  modalText: {
    fontFamily: "Nunito_400Regular",
    fontSize: 14,
    color: Colors.light.textSecondary,
    textAlign: "center",
    lineHeight: 22,
    marginBottom: 20,
  },
  modalButton: {
    backgroundColor: Colors.light.tint,
    borderRadius: 14,
    paddingVertical: 14,
    paddingHorizontal: 40,
  },
  modalButtonText: {
    fontFamily: "Nunito_700Bold",
    fontSize: 16,
    color: "#FFFFFF",
  },
  errorContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: Colors.light.background,
    gap: 12,
  },
  errorText: {
    fontFamily: "Nunito_600SemiBold",
    fontSize: 16,
    color: Colors.light.textSecondary,
  },
  retryButton: {
    paddingHorizontal: 24,
    paddingVertical: 10,
    backgroundColor: Colors.light.tint,
    borderRadius: 12,
    marginTop: 8,
  },
  retryText: {
    fontFamily: "Nunito_700Bold",
    fontSize: 14,
    color: "#FFFFFF",
  },
});
