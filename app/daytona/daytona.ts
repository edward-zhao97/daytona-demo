/**
 * @Author: ZhaoDongSheng
 * @Date: 2025-08-13 21:04:32
 * @LastEditors: ZhaoDongSheng
 * @LastEditTime: 2025-08-13 21:07:38
 * Copyright (c) 2025 by ZhaoDongSheng, All Rights Reserved.
 */

import { Daytona } from '@daytonaio/sdk'

export async function sandbox() {
    // Initialize the SDK (uses environment variables by default)
    const daytona = new Daytona()

    // Create a new sandbox
    const sandbox = await daytona.create({
        language: 'typescript',
        envVars: { NODE_ENV: 'development' },
    })

    // Execute a command
    const response = await sandbox.process.executeCommand('echo "Hello, World!"')
    console.log(response.result)
}
