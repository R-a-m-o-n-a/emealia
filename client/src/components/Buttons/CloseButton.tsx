import {ActionIcon} from '@mantine/core';
import {TbX} from "react-icons/tb";

export function CloseButton({onClick}: { onClick?: () => void }) {
    return (
        <ActionIcon
            aria-label="Close"
            onClick={onClick}
        >
            <TbX size={20} />
        </ActionIcon>
    );
}
