import type { InventoryItem, StockMovement } from '../types/common.types'
import { createRecordService } from './recordService'
import { demoInventory } from './demoData'

export const inventoryService = createRecordService<InventoryItem>('northstar.inventory', demoInventory)
export const inventoryHistoryService = createRecordService<StockMovement>('northstar.inventory.history')
