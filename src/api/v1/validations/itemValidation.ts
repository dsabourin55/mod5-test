import Joi from "joi";
import { RequestSchema } from "../middleware/validate";

/**
 * @openapi
 * components:
 *   schemas:
 *     Item:
 *       type: object
 *       required:
 *         - id
 *         - name
 *         - description
 *         - createdAt
 *         - updatedAt
 *       properties:
 *         id:
 *           type: string
 *           description: The unique identifier for an item
 *           example: "item_abc123"
 *         name:
 *           type: string
 *           description: The name of the item
 *           example: "Premium Widget"
 *         description:
 *           type: string
 *           description: The description of the item
 *           example: "A high-quality widget for all your needs"
 *         price:
 *           type: number
 *           description: The price of the item
 *           example: 29.99
 *         createdAt:
 *           type: string
 *           format: date-time
 *           description: The date and time when the item was created
 *           example: "2024-01-15T10:30:00Z"
 *         updatedAt:
 *           type: string
 *           format: date-time
 *           description: The date and time when the item was last updated
 *           example: "2024-01-20T14:45:00Z"
 */

export const itemSchemas: Record<string, RequestSchema> = {
    // POST /api/v1/items - Create new Item
    create: {
        body: Joi.object({
            name: Joi.string().required().messages({
                "any.required": "Name is required",
                "string.empty": "Name cannot be empty",
            }),
            description: Joi.string().required().messages({
                "any.required": "Description is required",
                "string.empty": "Description cannot be empty",
            }),
            price: Joi.number().optional().min(0).messages({
                "number.min": "Price must greater than 0",
            }),
        }),
    },

    // PUT /api/v1/items/:id - Update Item
    update: {
        params: Joi.object({
            id: Joi.string().required().messages({
                "any.required": "Item ID is required",
                "string.empty": "Item ID cannot be empty",
            }),
        }),
        body: Joi.object({
            name: Joi.string().optional().messages({
                "string.empty": "Name cannot be empty",
            }),
            description: Joi.string().optional().messages({
                "string.empty": "Description cannot be empty",
            }),
            price: Joi.number().optional().min(0).messages({
                "number.min": "Price must greater than 0",
            }),
        }),
    },
};
