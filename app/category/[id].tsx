import React, { useCallback, useState } from "react";
import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  Pressable,
  Platform,
  ActivityIndicator,
} from "react-native";
import { router, useLocalSearchParams, useFocusEffect } from "expo-router";
import { Feather, Ionicons } from "@expo/vector-icons";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import * as Haptics from "expo-haptics";
import AsyncStorage from "@react-native-async-storage/async-storage";
import Animated, { FadeInDown, FadeInRight } from "react-native-reanimated";

import Colors from "@/constants/colors";
import {
  getCategoryById,
  getExercisesByCategory,
  type Exercise,
} from "@/constants/exercises";

export default function CategoryScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const insets = useSafeAreaInsets();
  const [completedIds, setCompletedIds] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);
  const webTopInset = Platform.OS === "web" ? 67 : 0;

  const category = getCategoryById(id);
  const categoryExercises = getExercisesByCategory(id);

  useFocusEffect(
    useCallback(() => {
      loadCompleted();
    }, [])
  );

  const loadCompleted = async () => {
    try {
      const data = await AsyncStorage.getItem("completedExercises");
      if (data) {
        setCompletedIds(JSON.parse(data));
      }
    } catch (e) {
      console.log(e);
    } finally {
      setLoading(false);
    }
  };

  const handleExercisePress = (exerciseId: string) => {
    if (Platform.OS !== "web") {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    }
    router.push({ pathname: "/exercise/[id]", params: { id: exerciseId } });
  };

  if (!category) {
    return (
      <View style={styles.errorContainer}>
        <Ionicons name="alert-circle" size={48} color={Colors.light.danger} />
        <Text style={styles.errorText}>Kategori bulunamadi</Text>
        <Pressable style={styles.retryButton} onPress={() => router.back()}>
          <Text style={styles.retryText}>Geri Don</Text>
        </Pressable>
      </View>
    );
  }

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
          {category.title}
        </Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[styles.scrollContent, { paddingBottom: 40 }]}
      >
        <Animated.View entering={FadeInDown.duration(400)}>
          <View
            style={[
              styles.categoryHeader,
              { backgroundColor: category.color + "12" },
            ]}
          >
            <View
              style={[
                styles.categoryIconLarge,
                { backgroundColor: category.color + "20" },
              ]}
            >
              <Feather
                name={category.icon as any}
                size={32}
                color={category.color}
              />
            </View>
            <Text style={styles.categoryName}>{category.title}</Text>
            <Text style={styles.categoryDesc}>{category.subtitle}</Text>
            <Text style={[styles.exerciseCountBadge, { color: category.color }]}>
              {categoryExercises.length} egzersiz
            </Text>
          </View>
        </Animated.View>

        {loading ? (
          <ActivityIndicator
            size="large"
            color={Colors.light.tint}
            style={{ marginTop: 40 }}
          />
        ) : categoryExercises.length === 0 ? (
          <View style={styles.emptyState}>
            <Ionicons
              name="fitness-outline"
              size={48}
              color={Colors.light.tabIconDefault}
            />
            <Text style={styles.emptyText}>
              Bu kategoride henuz egzersiz yok
            </Text>
          </View>
        ) : (
          categoryExercises.map((exercise, index) => (
            <ExerciseItem
              key={exercise.id}
              exercise={exercise}
              index={index}
              isCompleted={completedIds.includes(exercise.id)}
              color={category.color}
              onPress={() => handleExercisePress(exercise.id)}
            />
          ))
        )}
      </ScrollView>
    </View>
  );
}

function ExerciseItem({
  exercise,
  index,
  isCompleted,
  color,
  onPress,
}: {
  exercise: Exercise;
  index: number;
  isCompleted: boolean;
  color: string;
  onPress: () => void;
}) {
  const difficultyColor =
    exercise.difficulty === "Kolay"
      ? "#0D9F61"
      : exercise.difficulty === "Orta"
      ? "#F5A623"
      : "#E85D4A";

  return (
    <Animated.View entering={FadeInRight.duration(400).delay(index * 100)}>
      <Pressable
        style={({ pressed }) => [
          styles.exerciseCard,
          {
            transform: [{ scale: pressed ? 0.97 : 1 }],
            borderLeftWidth: 4,
            borderLeftColor: color,
          },
        ]}
        onPress={onPress}
      >
        <View style={styles.exerciseContent}>
          <View style={styles.exerciseTop}>
            <Text style={styles.exerciseTitle}>{exercise.title}</Text>
            {isCompleted && (
              <View style={styles.completedBadge}>
                <Ionicons name="checkmark-circle" size={20} color="#0D9F61" />
              </View>
            )}
          </View>
          <Text style={styles.exerciseDesc} numberOfLines={2}>
            {exercise.description}
          </Text>
          <View style={styles.exerciseMeta}>
            <View style={styles.metaItem}>
              <Feather name="clock" size={13} color={Colors.light.textSecondary} />
              <Text style={styles.metaText}>{exercise.duration}</Text>
            </View>
            <View
              style={[
                styles.difficultyBadge,
                { backgroundColor: difficultyColor + "15" },
              ]}
            >
              <Text style={[styles.difficultyText, { color: difficultyColor }]}>
                {exercise.difficulty}
              </Text>
            </View>
          </View>
        </View>
        <Feather
          name="chevron-right"
          size={18}
          color={Colors.light.tabIconDefault}
        />
      </Pressable>
    </Animated.View>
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
  categoryHeader: {
    borderRadius: 20,
    padding: 24,
    alignItems: "center",
    marginBottom: 24,
  },
  categoryIconLarge: {
    width: 64,
    height: 64,
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 14,
  },
  categoryName: {
    fontFamily: "Nunito_800ExtraBold",
    fontSize: 22,
    color: Colors.light.text,
    marginBottom: 4,
  },
  categoryDesc: {
    fontFamily: "Nunito_400Regular",
    fontSize: 14,
    color: Colors.light.textSecondary,
    marginBottom: 8,
  },
  exerciseCountBadge: {
    fontFamily: "Nunito_700Bold",
    fontSize: 13,
  },
  exerciseCard: {
    backgroundColor: Colors.light.card,
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    flexDirection: "row",
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 6,
    elevation: 1,
  },
  exerciseContent: {
    flex: 1,
    marginRight: 8,
  },
  exerciseTop: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 6,
  },
  exerciseTitle: {
    fontFamily: "Nunito_700Bold",
    fontSize: 16,
    color: Colors.light.text,
    flex: 1,
  },
  completedBadge: {
    marginLeft: 8,
  },
  exerciseDesc: {
    fontFamily: "Nunito_400Regular",
    fontSize: 13,
    color: Colors.light.textSecondary,
    lineHeight: 19,
    marginBottom: 8,
  },
  exerciseMeta: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  metaItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  metaText: {
    fontFamily: "Nunito_600SemiBold",
    fontSize: 12,
    color: Colors.light.textSecondary,
  },
  difficultyBadge: {
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: 8,
  },
  difficultyText: {
    fontFamily: "Nunito_700Bold",
    fontSize: 11,
  },
  emptyState: {
    alignItems: "center",
    paddingTop: 60,
    gap: 12,
  },
  emptyText: {
    fontFamily: "Nunito_400Regular",
    fontSize: 15,
    color: Colors.light.textSecondary,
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
