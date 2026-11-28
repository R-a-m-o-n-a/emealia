import type {Meal} from "@emealia/shared";
import {useAuth} from "../../../contexts/AuthContext.tsx";
import {useMealsWithCategoriesAndTags} from "../../../utils/data/helpers/useMealsWithCategoriesAndTags.ts";
import {t} from "../../../utils/translate.ts";
import {CategorySectionHeader} from "./CategorySectionHeader.tsx";
import {MealListItem} from "./MealListItem.tsx";

import classes from "./MealsList.module.css";

const UNCATEGORIZED_KEY = '__uncategorized__';

interface MealsListProps {
    /** When provided (e.g. from a search filter), overrides the full meal list. */
    filteredMeals?: Meal[] | null;
}

export function MealsList({filteredMeals}: MealsListProps) {
    const {userId} = useAuth();
    const result = useMealsWithCategoriesAndTags(userId);

    if (!result) {
        return <div className={classes.mealsList}>Loading...</div>;
    }

    const {meals, categoryMap} = result;

    // Use filtered list when a search is active, otherwise show all meals
    const displayMeals = filteredMeals ?? meals;

    const mealsByCategory = displayMeals.reduce<Record<string, typeof displayMeals>>((acc, meal) => {
        const categoryId = meal.categoryId ?? UNCATEGORIZED_KEY;
        acc[categoryId] = acc[categoryId] || [];
        acc[categoryId].push(meal);
        return acc;
    }, {});

    const sortedCategoryIds = Object.keys(mealsByCategory).sort((a, b) => {
        if (a === UNCATEGORIZED_KEY) return 1;
        if (b === UNCATEGORIZED_KEY) return -1;

        const nameA = categoryMap.get(a) ?? '';
        const nameB = categoryMap.get(b) ?? '';

        return nameA.localeCompare(nameB);
    });

    return (
        <div className={classes.mealsList}>
            {sortedCategoryIds.map((categoryId) => {
                const categoryName = categoryMap.get(categoryId) ?? t('Uncategorized');
                const categoryMeals = mealsByCategory[categoryId];

                return (
                    <section key={categoryId} className="MealsList-categoryGroup">
                        <CategorySectionHeader name={categoryName} id={categoryId} />
                        {categoryMeals.map((meal) => (
                            <MealListItem key={meal.id} meal={meal} />
                        ))}
                    </section>
                );
            })}
        </div>
    );
}