import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import {simulateHand, simulateMany, calculateBid} from './api';
import {SimulateHandRequest, SimulateManyRequest, CalculateBidRequest, ApiError} from './types';

const app = express();
const PORT = process.env.PORT || 3002;

// Middleware
app.use(helmet());
app.use(cors());
app.use(express.json());

// Validation helper
function validateNumCards(numCards: any): boolean {
    return typeof numCards === 'number' && numCards >= 1 && numCards <= 9;
}

function validateIterations(iterations: any): boolean {
    return typeof iterations === 'number' && iterations >= 1 && iterations <= 10000;
}

// Routes
app.post('/simulate/hand', (req, res) => {
    try {
        const {numCards}: SimulateHandRequest = req.body;

        if (!validateNumCards(numCards)) {
            const error: ApiError = {
                error: 'ValidationError',
                message: 'numCards must be a number between 1 and 9'
            };
            return res.status(400).json(error);
        }

        const result = simulateHand(numCards);
        res.json(result);
    } catch (error) {
        const apiError: ApiError = {
            error: 'InternalServerError',
            message: 'An error occurred while simulating the hand'
        };
        res.status(500).json(apiError);
    }
});

app.post('/simulate/many', (req, res) => {
    try {
        const {numCards, iterations}: SimulateManyRequest = req.body;

        if (!validateNumCards(numCards)) {
            const error: ApiError = {
                error: 'ValidationError',
                message: 'numCards must be a number between 1 and 9'
            };
            return res.status(400).json(error);
        }

        if (!validateIterations(iterations)) {
            const error: ApiError = {
                error: 'ValidationError',
                message: 'iterations must be a number between 1 and 10000'
            };
            return res.status(400).json(error);
        }

        const result = simulateMany(numCards, iterations);
        res.json(result);
    } catch (error) {
        const apiError: ApiError = {
            error: 'InternalServerError',
            message: 'An error occurred while running simulations'
        };
        res.status(500).json(apiError);
    }
});

// Calculate bid for specific hand
app.post('/calculate/bid', (req, res) => {
    try {
        const {hand, trump}: CalculateBidRequest = req.body;

        if (!Array.isArray(hand) || hand.length === 0) {
            const error: ApiError = {
                error: 'ValidationError',
                message: 'hand must be a non-empty array'
            };
            return res.status(400).json(error);
        }

        if (hand.length > 9) {
            const error: ApiError = {
                error: 'ValidationError',
                message: 'hand cannot have more than 9 cards'
            };
            return res.status(400).json(error);
        }

        const result = calculateBid(hand, trump);
        res.json(result);
    } catch (error) {
        const apiError: ApiError = {
            error: 'InternalServerError',
            message: 'An error occurred while calculating the bid'
        };
        res.status(500).json(apiError);
    }
});

// Health check
app.get('/health', (req, res) => {
    res.json({status: 'ok', timestamp: new Date().toISOString()});
});

// 404 handler
app.use((req, res) => {
    const error: ApiError = {
        error: 'NotFound',
        message: `Route ${req.method} ${req.path} not found`
    };
    res.status(404).json(error);
});

// Error handler
app.use((error: any, req: express.Request, res: express.Response, next: express.NextFunction) => {
    console.error('Unhandled error:', error);
    const apiError: ApiError = {
        error: 'InternalServerError',
        message: 'An unexpected error occurred'
    };
    res.status(500).json(apiError);
});

app.listen(PORT, () => {
    console.log(`🚀 Joker Simulation API server running on port ${PORT}`);
    console.log(`📊 Health check: http://localhost:${PORT}/health`);
    console.log(`🎯 Simulate hand: POST http://localhost:${PORT}/simulate/hand`);
    console.log(`📈 Simulate many: POST http://localhost:${PORT}/simulate/many`);
    console.log(`🧮 Calculate bid: POST http://localhost:${PORT}/calculate/bid`);
});
