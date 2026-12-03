import type {Meal} from "@emealia/shared";
import {Title} from "@mantine/core";
import {useState} from "react";
import {useAuth} from "../../contexts/AuthContext.tsx";
import {useMealsWithTagNames} from "../../utils/data/helpers/useMealsWithTagNames.ts";
import {ButtonGroup} from "../Buttons/ButtonGroup.tsx";
import {CloseButton} from "../Buttons/CloseButton.tsx";
import {MenuButton} from "../Buttons/MenuButton.tsx";
import {SearchButton} from "../Buttons/SearchButton.tsx";
import {SwappingButtons} from "../Buttons/SwappingButtons/SwappingButtons.tsx";
import {Navbar} from "../Navbar/Navbar.tsx";
import {MealsList} from "./MealsList/MealsList.tsx";
import classes from "./MealsPage.module.css";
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
                <Title
                    className={classes.title}
                    data-hidden={isSearchOpen || undefined}
                    aria-hidden={isSearchOpen}
                >
                    Meals
                </Title>
                <ButtonGroup>
                    <div
                        className={classes.searchContainer}
                        data-open={isSearchOpen || undefined}
                    >
                        <div
                            className={classes.searchbar}
                            aria-hidden={!isSearchOpen}
                            inert={!isSearchOpen}
                        >
                            <MealsSearchbar
                                meals={mealsWithTagNames}
                                allTags={allTags}
                                query={query}
                                onQueryChange={setQuery}
                                onFilteredMealsChange={setFilteredMeals}
                                isOpen={isSearchOpen}
                            />
                        </div>
                        <div
                            className={classes.searchButton}
                            aria-hidden={isSearchOpen}
                            inert={isSearchOpen}
                        >
                            <SearchButton onClick={() => setIsSearchOpen(true)} />
                        </div>
                    </div>
                    <SwappingButtons
                        togglingBoolean={isSearchOpen}
                        childIfTrue={<CloseButton onClick={handleCloseSearch} />}
                        childIfFalse={<MenuButton />}
                    />
                </ButtonGroup>
            </Navbar>
            <MealsList filteredMeals={filteredMeals} />
        </>
    );
}
