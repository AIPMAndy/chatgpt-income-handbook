# 咖啡店只给了营业时间，能让 ChatGPT 补上退款时限吗？

不能。只把店方确认过的内容写入问答表，给每条答案标上出处。缺少依据的退款时限应留空，交给门店确认。

> 教学演示。未核验真实用户需求、订单或回款。 本例可离线核对，不需要登录、提交数据或调用接口。

## 怎样复核

1. 选“门店问答”。模拟材料只写了周一至周五 09:00–18:00。分别核对工作日几点开门、退款多久能到账。
2. 工作日 09:00 开门，来源为演示资料“政策-01”。退款时限待确认，不能填预计天数。
3. 资料无授权或相互矛盾时暂停写答复，列出待核实项。
4. 对照模拟试单的第 2、4、5 关，检查谁能批准答案。

[网页中的简答](https://aipmandy.github.io/chatgpt-income-handbook/#worked-example) · [打开对应练习](https://aipmandy.github.io/chatgpt-income-handbook/?lang=zh&example=1#exercise) · [静态 JSON 示例](https://aipmandy.github.io/chatgpt-income-handbook/practice-example.json) · [AI 导读](https://aipmandy.github.io/chatgpt-income-handbook/llms.txt)

## Can ChatGPT fill in a café’s missing refund policy?

Use only approved facts and cite each one. Leave the refund period blank for the café to confirm.

> Teaching example. No verified customer demand, order or payment. This is a read-only example. No login, data submission or API call is needed.

1. Choose Café FAQ. The fictional source lists weekdays 09:00–18:00. Check the opening time and how long a refund takes.
2. Opens at 09:00 on weekdays, per sample record 政策-01. Refund timing remains unconfirmed.
3. Stop if sources conflict or permission is missing. List the open questions.
4. Check steps 2, 4 and 5 in the mock order for the approval process.

## 核对依据 · Sources

- [虚构试单与原始材料 · Fictional source sheet](https://aipmandy.github.io/chatgpt-income-handbook/docs/END-TO-END-TRIAL.md)
- [证据检查 · Evidence check](https://aipmandy.github.io/chatgpt-income-handbook/workbench.html#evidence)
- [OpenAI 的核实建议 · OpenAI on verification](https://help.openai.com/en/articles/8313428-does-chatgpt-tell-the-truth)

核对日期 2026-12-29 · Andy
