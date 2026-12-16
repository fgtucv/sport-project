import { render, screen, fireEvent } from "@testing-library/react";
import { Provider } from "react-redux";
import { configureStore } from "@reduxjs/toolkit";
import { gamesReducers } from "../../../../redux/games/slice";
import { getPastGamesService } from "../../../../api/services/games";

jest.mock("../../../../api/services/games", () => ({ getPastGamesService: jest.fn() }));

jest.mock("react-router-dom", () => jest.requireActual("react-router"));
global.TextEncoder = require("util").TextEncoder;
const { MemoryRouter, Routes, Route } = require("react-router-dom");
const Games = require("../../Games").default;

test.each([0, 3])("shows %i games and switches routes without refetching", async count => {
    getPastGamesService.mockResolvedValue(Array.from({ length: count }, (_, id) => ({ id })));
    const store = configureStore({
        reducer: { games: gamesReducers, auth: () => ({ session: { user: { id: "player" } } }) }
    });
    render(
        <Provider store={store}>
            <MemoryRouter>
                <Routes>
                    <Route element={<Games />}>
                        <Route index element={<p>Find games</p>} />
                        <Route path="my-events" element={<p>My games</p>} />
                    </Route>
                </Routes>
            </MemoryRouter>
        </Provider>
    );
    const badge = await screen.findByText(String(count));
    fireEvent.click(badge);
    expect(screen.getByText("My games")).toBeTruthy();
    expect(screen.getByText("Мої ігри").getAttribute("aria-current")).toBe("page");
    fireEvent.click(screen.getByText("Ігри"));
    expect(screen.getByText("Find games")).toBeTruthy();
    expect(screen.getByText("Ігри").getAttribute("aria-current")).toBe("page");
    expect(getPastGamesService).toHaveBeenCalledTimes(1);
});
