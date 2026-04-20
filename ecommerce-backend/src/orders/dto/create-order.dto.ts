import { IsArray, IsInt, Min } from 'class-validator';

class OrderItemDto {
  @IsInt()
  productId: number;

  @IsInt()
  @Min(1)
  quantity: number;
}

export class CreateOrderDto {
  @IsArray()
  items: OrderItemDto[];
}