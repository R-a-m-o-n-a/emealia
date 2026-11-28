import {ActionIcon} from '@mantine/core';
import {TbSearch} from "react-icons/tb";

export function SearchButton({onClick}: { onClick: () => void }) {
    return (
        <ActionIcon
            aria-label="Search for a meal"
            onClick={onClick}
        >
            <TbSearch size={20} />
        </ActionIcon>
    );
}
