import { SearchResult, Episode, VideoData, BookshelfData } from './types';
declare class ReelShortAPI {
    private headers;
    private baseUrl;
    private buildId;
    constructor();
    init(): Promise<void>;
    private updateBuildId;
    private makeRequest;
    search(keywords: string): Promise<SearchResult[]>;
    getEpisodes(bookId: string, filteredTitle: string): Promise<Episode[]>;
    getVideoUrl(episodeNum: number, filteredTitle: string, bookId: string, chapterId: string): Promise<VideoData | null>;
    private getRawBookshelves;
    private getBookIdFromSearch;
    private parseShelfData;
    private enrichWithBookIds;
    getDramaDub(): Promise<{
        data: BookshelfData | null;
        error: string | null;
    }>;
    getNewRelease(): Promise<{
        data: BookshelfData | null;
        error: string | null;
    }>;
    getRecommended(): Promise<{
        data: BookshelfData | null;
        error: string | null;
    }>;
    filterTitle(title: string): string;
}
export default ReelShortAPI;
