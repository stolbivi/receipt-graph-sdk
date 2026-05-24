#!/usr/bin/env node

import { receiptGraphMcpToolNames } from "./tools.js";

console.log(JSON.stringify({ tools: receiptGraphMcpToolNames }, null, 2));
