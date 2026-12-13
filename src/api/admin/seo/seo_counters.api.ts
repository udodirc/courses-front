import { BaseApi } from '../../base.api.ts';
import type { SeoCounters } from '../../../types/SeoCounters.ts';
import type { CreateSeoCountersDto } from '../../../dto/seo_counters.dto.ts';

export class SeoCountersApi extends BaseApi<CreateSeoCountersDto, SeoCounters> {
    protected resource = 'seo-counters';
}