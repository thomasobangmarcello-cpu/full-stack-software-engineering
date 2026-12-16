import { Test, TestingModule } from '@nestjs/testing';
import { CommunitiesService } from './communities.service.js';

describe('CommunitiesService', () => {
  let service: CommunitiesService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [CommunitiesService],
    }).compile();

    service = module.get<CommunitiesService>(CommunitiesService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('creates and retrieves a community', () => {
    const community = service.create({
      name: 'Umoja Developers',
      description: 'A community for developers',
      type: 'Technology',
    });

    expect(service.findOne(community.id)).toEqual(community);
  });

  it('searches communities by name', () => {
    service.create({
      name: 'Umoja Developers',
      description: 'A community for developers',
      type: 'Technology',
    });

    expect(service.findAll('developers')).toHaveLength(1);
    expect(service.findAll('missing')).toHaveLength(0);
  });
});
