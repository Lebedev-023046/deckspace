import { atom } from "@reatom/core";
import { useMemo, useRef } from "react";

interface SearchBarProps {
	expandable?: boolean;
}

export const useSearchBar = ({ expandable = false }: SearchBarProps) => {
	const isOpen = useMemo(() => atom(!expandable), [expandable]);
	const inputRef = useRef<HTMLInputElement>(null);

	const handleOpenChange = () => {
		if (!expandable) return;
		isOpen.set((prev) => !prev);
	};

	return { isOpen, inputRef, handleOpenChange };
};
