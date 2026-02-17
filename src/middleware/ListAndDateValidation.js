const { z } = require('zod');

const ListName = require('../services/external/books/objects/ListName');

const paramsSchema = z.object({
    date: z
        .string()
        .regex(/^\d{4}-\d{2}-\d{2}$/, 'Date must be YYYY-MM-DD')
        .refine((value) => {
            const parsed = new Date(value);

            return !isNaN(parsed.getTime()) && parsed.toISOString().startsWith(value);
        }, {
            message: 'Invalid date format'
        }),

    listName: z
        .string()
        .min(1, 'List name is required')
        .refine((value) => ListName.tryFrom(value), {
            message: 'Invalid list name'
        })
});

function listAndDateValidation(req, res, next) {
    const result = paramsSchema.safeParse(req.params);

    if (!result.success) {
        const formattedErrors = {};

        for (const issue of result.error.issues) {
            const field = issue.path[0];

            if (!formattedErrors[field]) {
                formattedErrors[field] = [];
            }

            formattedErrors[field].push(issue.message);
        }

        return res.status(400).json({
            message: 'Invalid parameters',
            errors: formattedErrors
        });
    }

    req.validatedParams = result.data;

    next();
}

module.exports = listAndDateValidation;
