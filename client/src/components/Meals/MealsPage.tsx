import type {Meal} from "@emealia/shared";
import {Title} from "@mantine/core";
import {useState} from "react";
import {useAuth} from "../../contexts/AuthContext.tsx";
import {useMealsWithTagNames} from "../../utils/data/helpers/useMealsWithTagNames.ts";
import {ButtonGroup} from "../Buttons/ButtonGroup.tsx";
import {CloseButton} from "../Buttons/CloseButton.tsx";
import {MenuButton} from "../Buttons/MenuButton.tsx";
import {SearchButton} from "../Buttons/SearchButton.tsx";
import {Navbar} from "../Navbar/Navbar.tsx";
import {MealsList} from "./MealsList/MealsList.tsx";
import {MealsSearchbar} from "./MealsSearchbar.tsx";

export function MealsPage() {
    const [isSearchOpen, setIsSearchOpen] = useState(false);
    const [query, setQuery] = useState("");
    const [filteredMeals, setFilteredMeals] = useState<Meal[] | null>(null);

    const {userId} = useAuth();
    const result = useMealsWithTagNames(userId);

    const mealsWithTagNames = result?.mealsWithTagNames ?? [];
    const allTags = result?.allTags ?? [];

    function handleCloseSearch() {
        setIsSearchOpen(false);
        setQuery("");
        setFilteredMeals(null);
    }

    return (
        <>
            <Navbar>
                {isSearchOpen
                    ? (
                        <MealsSearchbar
                            meals={mealsWithTagNames}
                            allTags={allTags}
                            query={query}
                            onQueryChange={setQuery}
                            onFilteredMealsChange={setFilteredMeals}
                        />
                    )
                    : <Title>Meals</Title>
                }
                <ButtonGroup>
                    {isSearchOpen
                        ? <CloseButton onClick={handleCloseSearch} />
                        : <SearchButton onClick={() => setIsSearchOpen(true)} />
                    }
                    <MenuButton />
                </ButtonGroup>
            </Navbar>
            <MealsList filteredMeals={filteredMeals} />
        </>
    );
}
