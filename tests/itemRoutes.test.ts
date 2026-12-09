import request from "supertest";
import { Request, Response, NextFunction } from "express";
import app from "../src/app";
import * as itemController from "../src/api/v1/controllers/itemController";
import { HTTP_STATUS } from "../src/constants/httpConstants";

jest.mock("../src/api/v1/controllers/itemController", () => ({
    getAllItems: jest.fn((_req: Request, res: Response) =>
        res.status(HTTP_STATUS.OK).send()
    ),
    createItem: jest.fn((_req: Request, res: Response) =>
        res.status(HTTP_STATUS.CREATED).send()
    ),
    updateItem: jest.fn((_req: Request, res: Response) =>
        res.status(HTTP_STATUS.OK).send()
    ),
    deleteItem: jest.fn((_req: Request, res: Response) =>
        res.status(HTTP_STATUS.OK).send()
    ),
}));

// Mocking authentication, essentially bypassing the actual authentication process by calling next()
jest.mock("../src/api/v1/middleware/authenticate", () => {
    return jest.fn((_req: Request, _res: Response, next: NextFunction) =>
        next()
    );
});

// Mocking authorization, essentially bypassing the actual authentication process by calling next() and passing empty _options
jest.mock("../src/api/v1/middleware/authorize", () => {
    return jest.fn(
        (_mockOptions) => (_req: Request, _res: Response, next: NextFunction) =>
            next()
    );
});

describe("Item Routes", () => {
    afterEach(() => {
        jest.clearAllMocks();
    });

    describe("GET /api/v1/items/", () => {
        it("should call getAllItems controller", async () => {
            await request(app).get("/api/v1/items/");
            expect(itemController.getAllItems).toHaveBeenCalled();
        });
    });

    describe("POST /api/v1/items/", () => {
        it("should call createItem controller with valid data", async () => {
            const mockItem = {
                name: "Test Item",
                description: "Test description",
            };

            await request(app)
                .post("/api/v1/items/")
                .set("Authorization", "Bearer mockedToken")
                .send(mockItem);
            expect(itemController.createItem).toHaveBeenCalled();
        });
    });

    describe("PUT /api/v1/items/:id", () => {
        it("should call updateItem controller with valid data", async () => {
            const mockItem = {
                name: "Updated Item",
                description: "Updated description",
            };

            await request(app)
                .put("/api/v1/items/testId")
                .set("Authorization", "Bearer mockedToken")
                .send(mockItem);
            expect(itemController.updateItem).toHaveBeenCalled();
        });
    });

    describe("DELETE /api/v1/items/:id", () => {
        it("should call deleteItem controller with valid data", async () => {
            await request(app)
                .delete("/api/v1/items/testId")
                .set("Authorization", "Bearer mockedToken");
            expect(itemController.deleteItem).toHaveBeenCalled();
        });
    });
});
