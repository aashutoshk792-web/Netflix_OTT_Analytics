import { memo } from "react";
import type { PropsWithChildren } from "react";

import { Provider } from "react-redux";

import { store } from "../store";

type StoreProviderProps = PropsWithChildren;

const StoreProvider = ({
    children,
}: StoreProviderProps) => {
    return (
        <Provider store={store}>
            {children}
        </Provider>
    );
};

StoreProvider.displayName = "StoreProvider";

export default memo(StoreProvider);