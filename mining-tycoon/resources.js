// Resource definitions and management

// Resource types with their properties
const RESOURCES = {
    dirt: {
        name: "Dirt",
        value: 1,
        color: "#8B4513",
        rarity: 0.8,
        minDepth: 0,
        icon: "🟤"
    },
    stone: {
        name: "Stone",
        value: 2,
        color: "#808080",
        rarity: 0.6,
        minDepth: 0,
        icon: "⚪"
    },
    coal: {
        name: "Coal",
        value: 5,
        color: "#36454F",
        rarity: 0.4,
        minDepth: 50,
        icon: "⚫"
    },
    copper: {
        name: "Copper",
        value: 8,
        color: "#B87333",
        rarity: 0.35,
        minDepth: 80,
        icon: "🟠"
    },
    iron: {
        name: "Iron",
        value: 10,
        color: "#A19D94",
        rarity: 0.3,
        minDepth: 100,
        icon: "⚙️"
    },
    silver: {
        name: "Silver",
        value: 20,
        color: "#C0C0C0",
        rarity: 0.2,
        minDepth: 200,
        icon: "🔘"
    },
    amethyst: {
        name: "Amethyst",
        value: 30,
        color: "#9966CC",
        rarity: 0.15,
        minDepth: 250,
        icon: "💜"
    },
    gold: {
        name: "Gold",
        value: 50,
        color: "#FFD700",
        rarity: 0.1,
        minDepth: 300,
        icon: "🟡"
    },
    emerald: {
        name: "Emerald",
        value: 75,
        color: "#50C878",
        rarity: 0.08,
        minDepth: 400,
        icon: "💚"
    },
    ruby: {
        name: "Ruby",
        value: 85,
        color: "#E0115F",
        rarity: 0.07,
        minDepth: 450,
        icon: "❤️"
    },
    diamond: {
        name: "Diamond",
        value: 100,
        color: "#B9F2FF",
        rarity: 0.05,
        minDepth: 500,
        icon: "💎"
    },
    sapphire: {
        name: "Sapphire",
        value: 120,
        color: "#0F52BA",
        rarity: 0.04,
        minDepth: 600,
        icon: "💙"
    },
    uranium: {
        name: "Uranium",
        value: 150,
        color: "#4CAF50",
        rarity: 0.03,
        minDepth: 700,
        icon: "☢️"
    },
    platinum: {
        name: "Platinum",
        value: 200,
        color: "#E5E4E2",
        rarity: 0.02,
        minDepth: 800,
        icon: "⚪"
    },
    titanium: {
        name: "Titanium",
        value: 250,
        color: "#878681",
        rarity: 0.015,
        minDepth: 900,
        icon: "⚙️"
    },
    meteorite: {
        name: "Meteorite",
        value: 300,
        color: "#673AB7",
        rarity: 0.01,
        minDepth: 1000,
        icon: "☄️"
    },
    fossil: {
        name: "Fossil",
        value: 350,
        color: "#795548",
        rarity: 0.008,
        minDepth: 1100,
        icon: "🦴"
    },
    ancientArtifact: {
        name: "Ancient Artifact",
        value: 500,
        color: "#FF9800",
        rarity: 0.005,
        minDepth: 1200,
        icon: "🏺"
    },
    obsidian: {
        name: "Obsidian",
        value: 600,
        color: "#1F1F1F",
        rarity: 0.004,
        minDepth: 1300,
        icon: "⬛"
    },
    magma: {
        name: "Magma Crystal",
        value: 800,
        color: "#FF5722",
        rarity: 0.003,
        minDepth: 1400,
        icon: "🔥"
    },
    crystalCore: {
        name: "Crystal Core",
        value: 1000,
        color: "#00BCD4",
        rarity: 0.002,
        minDepth: 1500,
        icon: "🔮"
    },
    voidMatter: {
        name: "Void Matter",
        value: 1500,
        color: "#311B92",
        rarity: 0.001,
        minDepth: 1800,
        icon: "✨"
    },
    starFragment: {
        name: "Star Fragment",
        value: 2000,
        color: "#FFC107",
        rarity: 0.0005,
        minDepth: 2000,
        icon: "⭐"
    },
    blackHoleShard: {
        name: "Black Hole Shard",
        value: 5000,
        color: "#000000",
        rarity: 0.0001,
        minDepth: 2500,
        icon: "⚫"
    }
};

// Resource Manager class
class ResourceManager {
    constructor() {
        this.inventory = {};
        this.money = 0;
        this.totalMoneyEarned = 0; // Track total money earned throughout the game
        this.energy = 100;
        this.maxEnergy = 100;
        this.storage = 0;
        this.maxStorage = 100;
        
        // Initialize inventory with zero for each resource
        Object.keys(RESOURCES).forEach(resource => {
            this.inventory[resource] = 0;
        });
    }
    
    // Add a resource to inventory
    addResource(type, amount = 1) {
        if (this.storage + amount > this.maxStorage) {
            showNotification("Storage is full!", true);
            return false;
        }
        
        // Make sure the resource type exists
        if (!RESOURCES[type]) {
            console.error("Invalid resource type:", type);
            return false;
        }
        
        this.inventory[type] = (this.inventory[type] || 0) + amount;
        this.storage += amount;
        this.updateDisplay();
        return true;
    }
    
    // Use energy for actions
    useEnergy(amount, stopDrilling = true) {
        if (this.energy < amount) {
            if (stopDrilling && window.gameManager) {
                window.gameManager.stopDrilling();
                showNotification("Not enough energy!", true);
            }
            return false;
        }
        
        this.energy -= amount;
        this.updateDisplay();
        return true;
    }
    
    // Recharge energy over time
    rechargeEnergy(amount) {
        this.energy = Math.min(this.energy + amount, this.maxEnergy);
        this.updateDisplay();
    }
    
    // Sell resources for money
    sellResources() {
        let totalValue = 0;
        let resourcesSold = {};
        
        Object.keys(this.inventory).forEach(resource => {
            // Skip if resource doesn't exist in RESOURCES
            if (!RESOURCES[resource]) {
                console.warn(`Unknown resource type in inventory: ${resource}`);
                return;
            }
            
            const amount = this.inventory[resource];
            if (amount > 0) {
                const value = RESOURCES[resource].value * amount;
                totalValue += value;
                resourcesSold[resource] = amount;
                this.inventory[resource] = 0;
            }
        });
        
        this.money += totalValue;
        this.totalMoneyEarned += totalValue; // Add to total money earned
        this.storage = 0;
        this.updateDisplay();
        
        if (totalValue > 0) {
            // Create a detailed message of what was sold
            let sellMessage = `Sold resources for $${totalValue}!`;
            
            // Add sparkle effect for big sales
            if (totalValue >= 1000) {
                sellMessage = `💰 JACKPOT! Sold resources for $${totalValue}! 💰`;
            }
            
            showNotification(sellMessage);
            
            // Play sell sound
            if (window.gameManager && window.gameManager.soundEnabled) {
                window.gameManager.playSound('sell');
                
                // Play special sound for big sales
                if (totalValue >= 1000) {
                    window.gameManager.playSound('jackpot');
                }
            }
            
            // Add visual effects for selling
            if (window.gameManager && window.gameManager.visualEffectsEnabled) {
                // Create money particles at the sell button
                const sellBtn = document.getElementById('sell-btn');
                if (sellBtn) {
                    const rect = sellBtn.getBoundingClientRect();
                    const canvasRect = window.gameManager.canvas.getBoundingClientRect();
                    
                    const x = rect.left - canvasRect.left + rect.width / 2;
                    const y = rect.top - canvasRect.top + rect.height / 2;
                    
                    window.gameManager.particleSystem.createMoneyParticles(x, y, 20);
                    
                    // Add floating text
                    window.gameManager.addFloatingText(
                        `+$${totalValue}!`,
                        window.gameManager.canvas.width / 2,
                        window.gameManager.canvas.height / 2,
                        '#FFD700',
                        24
                    );
                }
            }
            
            // Update upgrade buttons after selling resources
            if (window.gameManager && window.gameManager.upgradeManager) {
                window.gameManager.upgradeManager.updateUpgradesDisplay();
            }
        } else {
            showNotification("No resources to sell.", true);
        }
        
        return totalValue;
    }
    
    // Get a random resource based on depth and rarity
    getRandomResource(depth, luckyBonus = 0) {
        // Get current layer bonus (higher layers have better resource chances)
        const layerBonus = Math.floor(depth / 100);
        
        // Filter resources available at current depth
        const availableResources = Object.keys(RESOURCES).filter(
            resource => RESOURCES[resource].minDepth <= depth
        );
        
        // Sort by rarity (lower number = more rare)
        availableResources.sort((a, b) => 
            RESOURCES[a].rarity - RESOURCES[b].rarity
        );
        
        // Apply layer bonus to make better resources more common in deeper layers
        // For each layer, increase chance of better resources by 5%
        const layerRarityBonus = Math.min(0.5, layerBonus * 0.05);
        
        // Apply lucky bonus from upgrades
        const totalBonus = layerRarityBonus + luckyBonus;
        
        // Random number between 0 and 1, adjusted by layer bonus
        const rand = Math.random() * (1 - totalBonus);
        
        // Find the resource based on adjusted rarity
        for (const resource of availableResources) {
            if (rand <= RESOURCES[resource].rarity) {
                return resource;
            }
        }
        
        // Default to the most common resource (first in the sorted list)
        return availableResources[availableResources.length - 1];
    }
    
    // Update the display with current resource values
    updateDisplay() {
        document.querySelector("#money .resource-value").textContent = `$${Math.floor(this.money)}`;
        document.querySelector("#energy .resource-value").textContent = `${Math.floor(this.energy)}/${this.maxEnergy}`;
        document.querySelector("#storage .resource-value").textContent = `${this.storage}/${this.maxStorage}`;
        
        // Update total money earned display if it exists
        const totalMoneyElement = document.querySelector("#total-money .resource-value");
        if (totalMoneyElement) {
            totalMoneyElement.textContent = `$${Math.floor(this.totalMoneyEarned)}`;
        }
        
        // Calculate and update inventory value
        let inventoryValue = 0;
        Object.keys(this.inventory).forEach(resource => {
            if (RESOURCES[resource]) {
                inventoryValue += RESOURCES[resource].value * this.inventory[resource];
            }
        });
        
        // Update inventory value display if it exists
        const inventoryValueElement = document.querySelector("#inventory-value .resource-value");
        if (inventoryValueElement) {
            inventoryValueElement.textContent = `$${Math.floor(inventoryValue)}`;
        }
        
        // Update inventory display
        const inventoryList = document.getElementById("inventory-list");
        inventoryList.innerHTML = "";
        
        // Sort resources by value (highest first)
        const sortedResources = Object.keys(this.inventory)
            .filter(resource => RESOURCES[resource] && this.inventory[resource] > 0)
            .sort((a, b) => RESOURCES[b].value - RESOURCES[a].value);
        
        if (sortedResources.length === 0) {
            const emptyItem = document.createElement("div");
            emptyItem.className = "inventory-item empty";
            emptyItem.textContent = "No resources yet. Start drilling!";
            inventoryList.appendChild(emptyItem);
        } else {
            sortedResources.forEach(resource => {
                const item = document.createElement("div");
                item.className = "inventory-item";
                
                // Add special class for valuable resources
                if (RESOURCES[resource].value >= 100) {
                    item.classList.add("valuable");
                }
                
                item.innerHTML = `
                    <span>${RESOURCES[resource].icon} ${RESOURCES[resource].name}</span>
                    <span>${this.inventory[resource]} (Value: $${RESOURCES[resource].value * this.inventory[resource]})</span>
                `;
                inventoryList.appendChild(item);
            });
        }
    }
}

// Function to show notifications
function showNotification(message, isError = false) {
    const notifications = document.getElementById("notifications");
    const notification = document.createElement("div");
    notification.className = `notification ${isError ? "error" : ""}`;
    notification.textContent = message;
    
    notifications.appendChild(notification);
    
    // Remove notification after animation completes
    setTimeout(() => {
        notification.remove();
    }, 5000);
}
