export type RiotId = {
  gameName: string;
  tagLine: string;
};

export function parseRiotId(value: string): RiotId | null {
  const separatorIndex = value.indexOf("#");

  if (
    separatorIndex <= 0 ||
    separatorIndex !== value.lastIndexOf("#") ||
    separatorIndex === value.length - 1
  ) {
    return null;
  }

  const gameName = value.slice(0, separatorIndex).trim();
  const tagLine = value.slice(separatorIndex + 1).trim();

  if (!gameName || !tagLine) {
    return null;
  }

  return { gameName, tagLine };
}

export function parseRiotIdRouteSegment(segment: string): RiotId | null {
  if (segment.includes("#")) {
    return parseRiotId(segment);
  }

  try {
    return parseRiotId(decodeURIComponent(segment));
  } catch (error) {
    if (error instanceof URIError) {
      return null;
    }

    throw error;
  }
}

export function formatRiotId(riotId: RiotId): string {
  return `${riotId.gameName}#${riotId.tagLine}`;
}
