import type {Meal, Tag} from "@emealia/shared";
import {Combobox, TextInput, useCombobox} from "@mantine/core";
import Fuse from "fuse.js";
import {useEffect, useMemo, useRef} from "react";
import {TbChevronDown, TbChevronUp} from "react-icons/tb";
import classes from "./MealsSearchbar.module.css";

interface MealWithTagNames extends Meal {
    tagNames: string[];
}

interface SearchbarProps {
    meals: MealWithTagNames[];
    allTags: Tag[];
    query: string;
    onQueryChange: (query: string) => void;
    onFilteredMealsChange: (filtered: Meal[] | null) => void;
    isOpen?: boolean;
}

const MAX_SUGGESTIONS = 8;

export function MealsSearchbar({meals, allTags, query, onQueryChange, onFilteredMealsChange, isOpen = true}: SearchbarProps) {
    const combobox = useCombobox();
    const inputRef = useRef<HTMLInputElement>(null);
    const prevIsOpenRef = useRef(false);

    useEffect(() => {
        if (isOpen && !prevIsOpenRef.current) {
            inputRef.current?.focus({preventScroll: true});
        } else if (!isOpen && prevIsOpenRef.current) {
            inputRef.current?.blur();
            combobox.closeDropdown();
        }
        prevIsOpenRef.current = isOpen;
    }, [isOpen, combobox]);

    // Close suggestions the moment the user starts scrolling
    useEffect(() => {
        function handleScroll() {
            combobox.closeDropdown();
        }

        window.addEventListener("scroll", handleScroll, {passive: true});
        return () => window.removeEventListener("scroll", handleScroll);
    }, [combobox]);

    // Fuse instance for fuzzy searching meals
    const fuse = useMemo(() => new Fuse(meals, {
        keys: [
            {name: "title", weight: 2},
            {name: "freeText", weight: 1},
            {name: "tagNames", weight: 1.5},
        ],
        threshold: 0.4,
        includeScore: true,
        ignoreLocation: true,
    }), [meals]);

    // Suggestions = unique meal titles + unique tag names, filtered by current input
    const suggestions = useMemo(() => {
        const q = query.trim().toLowerCase();

        const titleSuggestions = meals
            .map((m) => ({id: m.id, label: m.title, group: "Meals"}))
            .filter((s) => s.label.toLowerCase().includes(q));

        const tagSuggestions = allTags
            .map((t) => ({id: t.id, label: t.name, group: "Tags"}))
            .filter((s) => s.label.toLowerCase().includes(q));

        const combined = [...tagSuggestions, ...titleSuggestions];
        return combined.slice(0, MAX_SUGGESTIONS);
    }, [query, meals, allTags]);

    function applyFilter(value: string) {
        const q = value.trim();
        if (!q) {
            onFilteredMealsChange(null);
            return;
        }
        const results = fuse.search(q).map((r) => r.item);
        onFilteredMealsChange(results);
    }

    function handleInputChange(e: React.ChangeEvent<HTMLInputElement>) {
        const val = e.currentTarget.value;
        onQueryChange(val);
        applyFilter(val);
        combobox.openDropdown();
        combobox.updateSelectedOptionIndex();
    }

    function handleOptionSubmit(val: string) {
        onQueryChange(val);
        applyFilter(val);
        combobox.closeDropdown();
        inputRef.current?.focus();
    }

    // Group the suggestions for rendering
    const groupedOptions = useMemo(() => {
        const groups: Record<string, typeof suggestions> = {};
        for (const s of suggestions) {
            groups[s.group] = groups[s.group] ?? [];
            groups[s.group].push(s);
        }
        return groups;
    }, [suggestions]);

    const dropdownArrow = combobox.dropdownOpened ? <TbChevronUp /> : <TbChevronDown />;

    return (
        <Combobox
            store={combobox}
            onOptionSubmit={handleOptionSubmit}
        >
            <Combobox.Target>
                <TextInput
                    ref={inputRef}
                    placeholder="Search meals…"
                    value={query}
                    onChange={handleInputChange}
                    onFocus={() => combobox.openDropdown()}
                    onBlur={() => combobox.closeDropdown()}
                    tabIndex={isOpen ? 0 : -1}
                    className={classes.searchInput}
                    rightSection={suggestions.length > 0 && query ? dropdownArrow : undefined}
                    rightSectionPointerEvents="none"
                    onClick={() => combobox.toggleDropdown()}
                    radius="xl"
                />
            </Combobox.Target>

            <Combobox.Dropdown hidden={!query || suggestions.length === 0}>
                <Combobox.Options>
                    {Object.entries(groupedOptions).map(([group, items]) => (
                        <Combobox.Group key={group} label={group}>
                            {items.map((item) => (
                                <Combobox.Option key={item.id} value={item.label}>
                                    {item.label}
                                </Combobox.Option>
                            ))}
                        </Combobox.Group>
                    ))}
                </Combobox.Options>
            </Combobox.Dropdown>
        </Combobox>
    );
}
