export interface TryOnOptions {
  style?: string;
  adjustments?: Record<string, unknown>;
}

export interface TryOnResult {
  imageUrl: string;
  success: boolean;
  error?: string;
}

export interface AIProvider {
  name: string;
  tryOnWig(
    userImageBase64: string,
    wigImageUrl: string,
    options?: TryOnOptions
  ): Promise<TryOnResult>;
}

export function getAIProvider(): AIProvider {
  const providerName = process.env.AI_PROVIDER || "mock";

  switch (providerName) {
    case "mock":
      return new MockProvider();
    default:
      return new MockProvider();
  }
}

class MockProvider implements AIProvider {
  name = "mock";

  async tryOnWig(
    userImageBase64: string,
    wigImageUrl: string,
  ): Promise<TryOnResult> {
    // Simulate processing delay
    await new Promise((resolve) => setTimeout(resolve, 2000));

    // In mock mode, return the user's own image as the "result"
    // In production, this would call an actual AI API
    return {
      imageUrl: userImageBase64.startsWith("data:")
        ? userImageBase64
        : `data:image/jpeg;base64,${userImageBase64}`,
      success: true,
    };
  }
}
