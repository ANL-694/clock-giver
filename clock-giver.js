// ClockGiver - 玩家加入时如果没有钟就给一个

ll.registerPlugin("ClockGiver", "1.0.0", { author: "ANL-694" });
log("[ClockGiver] 插件已加载");

mc.listen("onJoin", (player) => {
    // 延迟1秒，等背包完全加载
    setTimeout(() => {
        try {
            log("[ClockGiver] 检查玩家: " + player.name);

            const inv = player.getInventory();
            if (!inv) {
                log("[ClockGiver] 获取背包失败!");
                return;
            }

            // 检查背包里有没有钟
            let hasClock = false;
            const allItems = inv.getAllItems();
            for (let i = 0; i < allItems.length; i++) {
                const item = allItems[i];
                if (item && !item.isNull() && item.type === "minecraft:clock") {
                    hasClock = true;
                    log("[ClockGiver] 找到钟在格子 " + i);
                    break;
                }
            }

            if (!hasClock) {
                log("[ClockGiver] 玩家没有钟，正在给予...");
                const clock = mc.newItem("minecraft:clock", 1);
                if (clock) {
                    inv.addItem(clock);
                    player.refreshItems();
                    log("[ClockGiver] 给钟成功!");
                    player.tell("§e你还没有钟，已经给你放好了！");
                } else {
                    log("[ClockGiver] 创建钟物品失败!");
                }
            } else {
                log("[ClockGiver] 玩家已有钟，跳过");
            }
        } catch (e) {
            log("[ClockGiver] 错误: " + e);
        }
    }, 1000);
});
