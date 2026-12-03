import {Box} from "@mantine/core";
import {type ReactNode} from "react";
import {SwappingIconButton} from "./SwappingIconButton.tsx";

interface SwappingIconButtonProps {
    togglingBoolean: boolean;
    childIfTrue: ReactNode;
    childIfFalse: ReactNode;
}

export function SwappingButtons({togglingBoolean, childIfTrue, childIfFalse}: SwappingIconButtonProps) {
    return (
        <Box display="grid" flex="none">
            <SwappingIconButton hasRotatingAnimation={true} isVisible={togglingBoolean}>
                {childIfTrue}
            </SwappingIconButton>
            <SwappingIconButton isVisible={!togglingBoolean}>
                {childIfFalse}
            </SwappingIconButton>
        </Box>
    )
}