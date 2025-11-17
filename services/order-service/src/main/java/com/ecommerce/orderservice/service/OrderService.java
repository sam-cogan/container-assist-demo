package com.ecommerce.orderservice.service;

import com.ecommerce.orderservice.dto.CreateOrderRequest;
import com.ecommerce.orderservice.model.Order;
import com.ecommerce.orderservice.model.OrderItem;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;
import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.atomic.AtomicLong;
import java.util.stream.Collectors;

@Service
public class OrderService {
    private final Map<Long, Order> orders = new ConcurrentHashMap<>();
    private final AtomicLong orderIdCounter = new AtomicLong(1);

    public Order createOrder(CreateOrderRequest request) {
        Long orderId = orderIdCounter.getAndIncrement();
        
        List<OrderItem> items = request.getItems().stream()
            .map(item -> new OrderItem(
                item.getProductId(),
                item.getQuantity(),
                0.0 // Price would be fetched from product service in real app
            ))
            .collect(Collectors.toList());
        
        // Calculate total (in real app, would fetch prices from product service)
        Double totalAmount = items.stream()
            .mapToDouble(item -> item.getPrice() * item.getQuantity())
            .sum();
        
        Order order = new Order(
            orderId,
            request.getUserId(),
            items,
            totalAmount,
            "PENDING",
            LocalDateTime.now(),
            LocalDateTime.now()
        );
        
        orders.put(orderId, order);
        return order;
    }

    public Order getOrder(Long orderId) {
        return orders.get(orderId);
    }

    public List<Order> getAllOrders() {
        return new ArrayList<>(orders.values());
    }

    public List<Order> getOrdersByUser(Long userId) {
        return orders.values().stream()
            .filter(order -> order.getUserId().equals(userId))
            .collect(Collectors.toList());
    }

    public Order updateOrderStatus(Long orderId, String status) {
        Order order = orders.get(orderId);
        if (order != null) {
            order.setStatus(status);
            order.setUpdatedAt(LocalDateTime.now());
        }
        return order;
    }

    public boolean cancelOrder(Long orderId) {
        Order order = orders.get(orderId);
        if (order != null && "PENDING".equals(order.getStatus())) {
            order.setStatus("CANCELLED");
            order.setUpdatedAt(LocalDateTime.now());
            return true;
        }
        return false;
    }
}
