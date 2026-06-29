export async function handleDialog(
    page: import('@playwright/test').Page,
    action: 'accept' | 'dismiss' = 'accept'
): Promise<string> {
    const dialog = await page.waitForEvent('dialog');
    const message = dialog.message();
    if (action === 'accept') {
        await dialog.accept();
    } else {
        await dialog.dismiss();
    }
    return message;
}

export function generateRandomString(length: number = 8): string {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    let result = '';
    for (let i = 0; i < length; i++) {
        result += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return result;
}
