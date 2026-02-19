import React, { useEffect, useState, useCallback } from "react";
import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  Pressable,
  Platform,
  ActivityIndicator,
  FlatList,
} from "react-native";
import { router, useFocusEffect } from "expo-router";
import { Feather, Ionicons } from "@expo/vector-icons";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { LinearGradient } from "expo-linear-gradient";
import * as Haptics from "expo-haptics";
import AsyncStorage from "@react-native-async-storage/async-storage";
import Animated, {
  FadeInDown,
  FadeInRight,
} from "react-native-reanimated";

import Colors from "@/constants/colors";
import { categories } from "@/constants/exercises";
import { healthTips, type HealthTip } from "@/constants/health-tips";

export default function ExercisesScreen() {
  const insets = useSafeAreaInsets();
  const [completedCount, setCompletedCount] = useState(0);
  const [loading, setLoading] = useState(true);

  useFocusEffect(
    useCallback(() => {
      loadCompletedCount();
    }, [])
  );

  const loadCompletedCount = async () => {
    try {
      const data = await AsyncStorage.getItem("completedExercises");
      if (data) {
        const parsed = JSON.parse(data);
        setCompletedCount(parsed.length);
      }
    } catch (e) {
      console.log(e);
    } finally {
      setLoading(false);
    }
  };

  const handleCategoryPress = (categoryId: string) => {
    if (Platform.OS !== "web") {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    }
    router.push({ pathname: "/category/[id]", params: { id: categoryId } });
  };

  const webTopInset = Platform.OS === "web" ? 67 : 0;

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
            colors={["#0D9F61", "#087A4A"]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.headerCard}
          >
            <View style={styles.headerContent}>
              <Text style={styles.headerGreeting}>KOAH Egzersiz</Text>
              <Text style={styles.headerSubtitle}>
                Saglikli bir yasam icin{"\n"}duzenli egzersiz yapin
              </Text>
            </View>
            <View style={styles.statsRow}>
              <View style={styles.statItem}>
                <Text style={styles.statNumber}>
                  {categories.reduce((a, c) => a + c.exerciseCount, 0)}
                </Text>
                <Text style={styles.statLabel}>Egzersiz</Text>
              </View>
              <View style={styles.statDivider} />
              <View style={styles.statItem}>
                <Text style={styles.statNumber}>{categories.length}</Text>
                <Text style={styles.statLabel}>Kategori</Text>
              </View>
              <View style={styles.statDivider} />
              <View style={styles.statItem}>
                <Text style={styles.statNumber}>{completedCount}</Text>
                <Text style={styles.statLabel}>Tamamlanan</Text>
              </View>
            </View>
          </LinearGradient>
        </Animated.View>

        <Text style={styles.sectionTitle}>Egzersiz Kategorileri</Text>

        {categories.map((category, index) => (
          <CategoryCard
            key={category.id}
            category={category}
            index={index}
            onPress={() => handleCategoryPress(category.id)}
          />
        ))}

        <View style={styles.tipsHeader}>
          <Text style={styles.sectionTitle}>Saglik Kosesi</Text>
          <Text style={styles.tipsSubtitle}>Bilgi ve oneriler</Text>
        </View>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.tipsScroll}
          style={styles.tipsContainer}
        >
          {healthTips.map((tip, index) => (
            <HealthTipCard key={tip.id} tip={tip} index={index} />
          ))}
        </ScrollView>
      </ScrollView>
    </View>
  );
}

function CategoryCard({
  category,
  index,
  onPress,
}: {
  category: (typeof categories)[0];
  index: number;
  onPress: () => void;
}) {
  return (
    <Animated.View entering={FadeInRight.duration(400).delay(index * 100)}>
      <Pressable
        style={({ pressed }) => [
          styles.categoryCard,
          { transform: [{ scale: pressed ? 0.97 : 1 }] },
        ]}
        onPress={onPress}
      >
        <View
          style={[styles.categoryIconWrap, { backgroundColor: category.color + "15" }]}
        >
          <Feather
            name={category.icon as any}
            size={24}
            color={category.color}
          />
        </View>
        <View style={styles.categoryInfo}>
          <Text style={styles.categoryTitle}>{category.title}</Text>
          <Text style={styles.categorySubtitle}>{category.subtitle}</Text>
          <Text style={[styles.categoryCount, { color: category.color }]}>
            {category.exerciseCount} egzersiz
          </Text>
        </View>
        <Feather name="chevron-right" size={20} color={Colors.light.tabIconDefault} />
      </Pressable>
    </Animated.View>
  );
}

function HealthTipCard({ tip, index }: { tip: HealthTip; index: number }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <Pressable
      style={({ pressed }) => [
        styles.tipCard,
        { transform: [{ scale: pressed ? 0.97 : 1 }] },
      ]}
      onPress={() => setExpanded(!expanded)}
    >
      <View style={styles.tipCardHeader}>
        <View style={[styles.tipIconWrap, { backgroundColor: tip.color + "15" }]}>
          <Ionicons name={tip.icon as any} size={22} color={tip.color} />
        </View>
        <View style={[styles.tipCategoryBadge, { backgroundColor: tip.color + "15" }]}>
          <Text style={[styles.tipCategoryText, { color: tip.color }]}>
            {tip.category}
          </Text>
        </View>
      </View>
      <Text style={styles.tipTitle} numberOfLines={expanded ? undefined : 2}>
        {tip.title}
      </Text>
      <Text style={styles.tipContent} numberOfLines={expanded ? undefined : 3}>
        {tip.content}
      </Text>
      <View style={styles.tipFooter}>
        <Text style={[styles.tipReadMore, { color: tip.color }]}>
          {expanded ? "Kapat" : "Devamini oku"}
        </Text>
        <Feather
          name={expanded ? "chevron-up" : "chevron-down"}
          size={14}
          color={tip.color}
        />
      </View>
    </Pressable>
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
  headerCard: {
    borderRadius: 20,
    padding: 24,
    marginBottom: 24,
  },
  headerContent: {
    marginBottom: 20,
  },
  headerGreeting: {
    fontFamily: "Nunito_800ExtraBold",
    fontSize: 26,
    color: "#FFFFFF",
    marginBottom: 6,
  },
  headerSubtitle: {
    fontFamily: "Nunito_400Regular",
    fontSize: 15,
    color: "rgba(255,255,255,0.85)",
    lineHeight: 22,
  },
  statsRow: {
    flexDirection: "row",
    backgroundColor: "rgba(255,255,255,0.15)",
    borderRadius: 14,
    paddingVertical: 14,
    paddingHorizontal: 12,
    alignItems: "center",
  },
  statItem: {
    flex: 1,
    alignItems: "center",
  },
  statNumber: {
    fontFamily: "Nunito_800ExtraBold",
    fontSize: 22,
    color: "#FFFFFF",
  },
  statLabel: {
    fontFamily: "Nunito_400Regular",
    fontSize: 12,
    color: "rgba(255,255,255,0.8)",
    marginTop: 2,
  },
  statDivider: {
    width: 1,
    height: 30,
    backgroundColor: "rgba(255,255,255,0.3)",
  },
  sectionTitle: {
    fontFamily: "Nunito_700Bold",
    fontSize: 20,
    color: Colors.light.text,
    marginBottom: 16,
  },
  categoryCard: {
    backgroundColor: Colors.light.card,
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    flexDirection: "row",
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 2,
  },
  categoryIconWrap: {
    width: 50,
    height: 50,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
  },
  categoryInfo: {
    flex: 1,
    marginLeft: 14,
  },
  categoryTitle: {
    fontFamily: "Nunito_700Bold",
    fontSize: 16,
    color: Colors.light.text,
  },
  categorySubtitle: {
    fontFamily: "Nunito_400Regular",
    fontSize: 13,
    color: Colors.light.textSecondary,
    marginTop: 2,
  },
  categoryCount: {
    fontFamily: "Nunito_600SemiBold",
    fontSize: 12,
    marginTop: 4,
  },
  tipsHeader: {
    marginTop: 12,
    marginBottom: 4,
  },
  tipsSubtitle: {
    fontFamily: "Nunito_400Regular",
    fontSize: 13,
    color: Colors.light.textSecondary,
    marginTop: -10,
    marginBottom: 12,
  },
  tipsContainer: {
    marginHorizontal: -20,
  },
  tipsScroll: {
    paddingHorizontal: 20,
    gap: 14,
    paddingBottom: 4,
  },
  tipCard: {
    backgroundColor: Colors.light.card,
    borderRadius: 18,
    padding: 18,
    width: 240,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 2,
  },
  tipCardHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 12,
  },
  tipIconWrap: {
    width: 42,
    height: 42,
    borderRadius: 13,
    alignItems: "center",
    justifyContent: "center",
  },
  tipCategoryBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
  },
  tipCategoryText: {
    fontFamily: "Nunito_700Bold",
    fontSize: 11,
  },
  tipTitle: {
    fontFamily: "Nunito_700Bold",
    fontSize: 15,
    color: Colors.light.text,
    marginBottom: 6,
    lineHeight: 21,
  },
  tipContent: {
    fontFamily: "Nunito_400Regular",
    fontSize: 13,
    color: Colors.light.textSecondary,
    lineHeight: 20,
    marginBottom: 10,
  },
  tipFooter: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  tipReadMore: {
    fontFamily: "Nunito_600SemiBold",
    fontSize: 12,
  },
});
