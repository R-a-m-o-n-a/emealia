import type {ReactNode} from 'react';
import styles from './SwappingIconButton.module.css';

interface SwappingIconButtonProps {
    hasRotatingAnimation?: boolean;
    isVisible: boolean;
    children: ReactNode;
}

export function SwappingIconButton({hasRotatingAnimation = false, isVisible, children}: SwappingIconButtonProps) {
    return (
        <div
            className={`${styles.swappingButtonSlot} ${isVisible ? styles.visible : styles.hidden} ${hasRotatingAnimation ? styles.rotating : ''}`}
            aria-hidden={!isVisible}
            inert={!isVisible}
        >
            {children}
        </div>
    );
}