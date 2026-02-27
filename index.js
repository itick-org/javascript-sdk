class Client {
    constructor(token) {
        this.token = token;
        this.baseURL = 'https://api.itick.org';
        this.wssURL = 'wss://api.itick.org';
        this.ws = null;
        this.wsPath = null;
        this.isRunning = false;
        this.reconnectAttempts = 0;
        this.pingInterval = null;
        this.reconnectTimeout = null;
        
        // WebSocket constants
        this.PING_INTERVAL = 30000; // 30 seconds
        this.RECONNECT_INTERVAL = 5000; // 5 seconds
        this.MAX_RECONNECT_ATTEMPTS = 10;
        
        // Callbacks
        this.messageHandler = null;
        this.errorHandler = null;
        this.openHandler = null;
        this.closeHandler = null;
    }

    async get(path, params = {}) {
        let url = this.baseURL + path;
        if (Object.keys(params).length > 0) {
            url += '?' + new URLSearchParams(params).toString();
        }

        try {
            const response = await fetch(url, {
                method: 'GET',
                headers: {
                    'accept': 'application/json',
                    'token': this.token
                }
            });

            const data = await response.json();
            if (data.code !== 0) {
                throw new Error('API error: ' + data.msg);
            }

            return data.data;
        } catch (error) {
            throw error;
        }
    }

    // WebSocket methods
    setMessageHandler(handler) {
        this.messageHandler = handler;
    }

    setErrorHandler(handler) {
        this.errorHandler = handler;
    }

    setOpenHandler(handler) {
        this.openHandler = handler;
    }

    setCloseHandler(handler) {
        this.closeHandler = handler;
    }

    connectWebSocket(path) {
        this.wsPath = path;
        this._connectWebSocket();
    }

    _connectWebSocket() {
        if (this.isRunning) return;

        try {
            this.ws = new WebSocket(this.wssURL + this.wsPath + '?token=' + this.token);
            this.isRunning = true;
            this.reconnectAttempts = 0;

            this.ws.onopen = () => {
                console.log('WebSocket connected: ' + this.wsPath);
                if (this.openHandler) {
                    this.openHandler();
                }
                this._startPing();
            };

            this.ws.onmessage = (event) => {
                if (this.messageHandler) {
                    this.messageHandler(event.data);
                }
            };

            this.ws.onerror = (error) => {
                console.error('WebSocket error:', error);
                if (this.errorHandler) {
                    this.errorHandler(error);
                }
            };

            this.ws.onclose = () => {
                console.log('WebSocket closed');
                this.isRunning = false;
                this._stopPing();
                if (this.closeHandler) {
                    this.closeHandler();
                }
                this._reconnect();
            };
        } catch (error) {
            console.error('WebSocket connection error:', error);
            if (this.errorHandler) {
                this.errorHandler(error);
            }
            this._reconnect();
        }
    }

    _startPing() {
        this._stopPing();
        this.pingInterval = setInterval(() => {
            if (this.ws && this.ws.readyState === WebSocket.OPEN) {
                this.ws.send('ping');
            }
        }, this.PING_INTERVAL);
    }

    _stopPing() {
        if (this.pingInterval) {
            clearInterval(this.pingInterval);
            this.pingInterval = null;
        }
    }

    _reconnect() {
        if (this.reconnectAttempts >= this.MAX_RECONNECT_ATTEMPTS) {
            console.error('Max reconnect attempts reached');
            return;
        }

        this.reconnectAttempts++;
        console.log('Attempting to reconnect... (' + this.reconnectAttempts + '/' + this.MAX_RECONNECT_ATTEMPTS + ')');
        
        this.reconnectTimeout = setTimeout(() => {
            this._connectWebSocket();
        }, this.RECONNECT_INTERVAL);
    }

    sendWebSocketMessage(message) {
        if (!this.isRunning || !this.ws || this.ws.readyState !== WebSocket.OPEN) {
            if (this.errorHandler) {
                this.errorHandler('WebSocket not connected');
            }
            return;
        }
        this.ws.send(message);
    }

    closeWebSocket() {
        if (this.isRunning) {
            this.isRunning = false;
            this._stopPing();
            if (this.reconnectTimeout) {
                clearTimeout(this.reconnectTimeout);
                this.reconnectTimeout = null;
            }
            if (this.ws) {
                this.ws.close();
                this.ws = null;
            }
            if (this.closeHandler) {
                this.closeHandler();
            }
        }
    }

    isWebSocketConnected() {
        return this.isRunning && this.ws && this.ws.readyState === WebSocket.OPEN;
    }

    // 基础模块
    getSymbolList() {
        return this.get('/symbol/list');
    }

    getSymbolHolidays() {
        return this.get('/symbol/holidays');
    }

    // 股票模块
    getStockInfo(region, code) {
        return this.get('/stock/info', { region, code });
    }

    getStockIPO(region, code) {
        return this.get('/stock/ipo', { region, code });
    }

    getStockSplit(region, code) {
        return this.get('/stock/split', { region, code });
    }

    getStockTick(region, code) {
        return this.get('/stock/tick', { region, code });
    }

    getStockQuote(region, code) {
        return this.get('/stock/quote', { region, code });
    }

    getStockDepth(region, code) {
        return this.get('/stock/depth', { region, code });
    }

    getStockKline(region, code, period, limit, end = null) {
        const params = { region, code, period, limit };
        if (end) {
            params.end = end;
        }
        return this.get('/stock/kline', params);
    }

    getStockTicks(region, codes) {
        return this.get('/stock/ticks', { region, codes: codes.join(',') });
    }

    getStockQuotes(region, codes) {
        return this.get('/stock/quotes', { region, codes: codes.join(',') });
    }

    getStockDepths(region, codes) {
        return this.get('/stock/depths', { region, codes: codes.join(',') });
    }

    getStockKlines(region, codes, period, limit, end = null) {
        const params = { region, codes: codes.join(','), period, limit };
        if (end) {
            params.end = end;
        }
        return this.get('/stock/klines', params);
    }

    connectStockWebSocket() {
        this.connectWebSocket('/stock');
    }

    // 指数模块
    getIndicesTick(region, code) {
        return this.get('/indices/tick', { region, code });
    }

    getIndicesQuote(region, code) {
        return this.get('/indices/quote', { region, code });
    }

    getIndicesDepth(region, code) {
        return this.get('/indices/depth', { region, code });
    }

    getIndicesKline(region, code, period, limit, end = null) {
        const params = { region, code, period, limit };
        if (end) {
            params.end = end;
        }
        return this.get('/indices/kline', params);
    }

    getIndicesTicks(region, codes) {
        return this.get('/indices/ticks', { region, codes: codes.join(',') });
    }

    getIndicesQuotes(region, codes) {
        return this.get('/indices/quotes', { region, codes: codes.join(',') });
    }

    getIndicesDepths(region, codes) {
        return this.get('/indices/depths', { region, codes: codes.join(',') });
    }

    getIndicesKlines(region, codes, period, limit, end = null) {
        const params = { region, codes: codes.join(','), period, limit };
        if (end) {
            params.end = end;
        }
        return this.get('/indices/klines', params);
    }

    connectIndicesWebSocket() {
        this.connectWebSocket('/indices');
    }

    // 期货模块
    getFutureTick(region, code) {
        return this.get('/future/tick', { region, code });
    }

    getFutureQuote(region, code) {
        return this.get('/future/quote', { region, code });
    }

    getFutureDepth(region, code) {
        return this.get('/future/depth', { region, code });
    }

    getFutureKline(region, code, period, limit, end = null) {
        const params = { region, code, period, limit };
        if (end) {
            params.end = end;
        }
        return this.get('/future/kline', params);
    }

    getFutureTicks(region, codes) {
        return this.get('/future/ticks', { region, codes: codes.join(',') });
    }

    getFutureQuotes(region, codes) {
        return this.get('/future/quotes', { region, codes: codes.join(',') });
    }

    getFutureDepths(region, codes) {
        return this.get('/future/depths', { region, codes: codes.join(',') });
    }

    getFutureKlines(region, codes, period, limit, end = null) {
        const params = { region, codes: codes.join(','), period, limit };
        if (end) {
            params.end = end;
        }
        return this.get('/future/klines', params);
    }

    connectFutureWebSocket() {
        this.connectWebSocket('/future');
    }

    // 基金模块
    getFundTick(region, code) {
        return this.get('/fund/tick', { region, code });
    }

    getFundQuote(region, code) {
        return this.get('/fund/quote', { region, code });
    }

    getFundDepth(region, code) {
        return this.get('/fund/depth', { region, code });
    }

    getFundKline(region, code, period, limit, end = null) {
        const params = { region, code, period, limit };
        if (end) {
            params.end = end;
        }
        return this.get('/fund/kline', params);
    }

    getFundTicks(region, codes) {
        return this.get('/fund/ticks', { region, codes: codes.join(',') });
    }

    getFundQuotes(region, codes) {
        return this.get('/fund/quotes', { region, codes: codes.join(',') });
    }

    getFundDepths(region, codes) {
        return this.get('/fund/depths', { region, codes: codes.join(',') });
    }

    getFundKlines(region, codes, period, limit, end = null) {
        const params = { region, codes: codes.join(','), period, limit };
        if (end) {
            params.end = end;
        }
        return this.get('/fund/klines', params);
    }

    connectFundWebSocket() {
        this.connectWebSocket('/fund');
    }

    // 外汇模块
    getForexTick(region, code) {
        return this.get('/forex/tick', { region, code });
    }

    getForexQuote(region, code) {
        return this.get('/forex/quote', { region, code });
    }

    getForexDepth(region, code) {
        return this.get('/forex/depth', { region, code });
    }

    getForexKline(region, code, period, limit, end = null) {
        const params = { region, code, period, limit };
        if (end) {
            params.end = end;
        }
        return this.get('/forex/kline', params);
    }

    getForexTicks(region, codes) {
        return this.get('/forex/ticks', { region, codes: codes.join(',') });
    }

    getForexQuotes(region, codes) {
        return this.get('/forex/quotes', { region, codes: codes.join(',') });
    }

    getForexDepths(region, codes) {
        return this.get('/forex/depths', { region, codes: codes.join(',') });
    }

    getForexKlines(region, codes, period, limit, end = null) {
        const params = { region, codes: codes.join(','), period, limit };
        if (end) {
            params.end = end;
        }
        return this.get('/forex/klines', params);
    }

    connectForexWebSocket() {
        this.connectWebSocket('/forex');
    }

    // 加密货币模块
    getCryptoTick(region, code) {
        return this.get('/crypto/tick', { region, code });
    }

    getCryptoQuote(region, code) {
        return this.get('/crypto/quote', { region, code });
    }

    getCryptoDepth(region, code) {
        return this.get('/crypto/depth', { region, code });
    }

    getCryptoKline(region, code, period, limit, end = null) {
        const params = { region, code, period, limit };
        if (end) {
            params.end = end;
        }
        return this.get('/crypto/kline', params);
    }

    getCryptoTicks(region, codes) {
        return this.get('/crypto/ticks', { region, codes: codes.join(',') });
    }

    getCryptoQuotes(region, codes) {
        return this.get('/crypto/quotes', { region, codes: codes.join(',') });
    }

    getCryptoDepths(region, codes) {
        return this.get('/crypto/depths', { region, codes: codes.join(',') });
    }

    getCryptoKlines(region, codes, period, limit, end = null) {
        const params = { region, codes: codes.join(','), period, limit };
        if (end) {
            params.end = end;
        }
        return this.get('/crypto/klines', params);
    }

    connectCryptoWebSocket() {
        this.connectWebSocket('/crypto');
    }
}

// 导出模块
if (typeof module !== 'undefined' && module.exports) {
    module.exports = Client;
} else if (typeof window !== 'undefined') {
    window.iTickClient = Client;
}