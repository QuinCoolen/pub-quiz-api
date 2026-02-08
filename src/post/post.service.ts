import { Injectable, NotFoundException } from '@nestjs/common';
import { CreatePostDto } from './dto/create-post.dto';
import { UpdatePostDto } from './dto/update-post.dto';
import { Post } from './entities/post.entity';
import { InjectRepository } from '@mikro-orm/nestjs';
import { EntityManager, EntityRepository, wrap } from '@mikro-orm/postgresql';

@Injectable()
export class PostService {
  constructor(
    @InjectRepository(Post)
    private readonly postRepository: EntityRepository<Post>,
    private readonly em: EntityManager,
  ) {}

  async create(createPostDto: CreatePostDto) {
    const newPost = this.postRepository.create(createPostDto);
    await this.em.persist(newPost).flush();
    return newPost;
  }

  async findAll() {
    return this.postRepository.findAll();
  }

  async findOne(id: number) {
    return this.postRepository.findOne({ id });
  }

  async update(id: number, updatePostDto: UpdatePostDto) {
      const existingPost = await this.postRepository.findOne({ id });
  
      if (!existingPost) {
        throw new NotFoundException();
      }
  
      wrap(existingPost).assign(updatePostDto);
  
      await this.em.flush();
  
      return existingPost;
  }

  async remove(id: number) {
      const post = await this.postRepository.findOne({ id });
  
      if (!post) {
        throw new NotFoundException();
      }
  
      await this.em.remove(post).flush();
  
      return true;
  }
}
