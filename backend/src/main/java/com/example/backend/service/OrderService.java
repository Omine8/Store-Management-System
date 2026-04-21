package com.example.backend.service;

import java.util.ArrayList;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.example.backend.dto.OrderItemRequest;
import com.example.backend.dto.OrderRequest;
import com.example.backend.model.Customer;
import com.example.backend.model.Order;
import com.example.backend.model.OrderItem;
import com.example.backend.model.Product;
import com.example.backend.repository.CustomerRepository;
import com.example.backend.repository.OrderRepository;
import com.example.backend.repository.ProductRepository;

@Service
public class OrderService {

    @Autowired
    private OrderRepository orderRepo;

    @Autowired
    private ProductRepository productRepo;

    @Autowired
    private CustomerRepository customerRepo;

    public Order createOrder(Order order) {

        Customer customer = customerRepo.findById(order.getCustomer().getId())
                .orElseThrow(() -> new RuntimeException("Customer not found"));

        order.setCustomer(customer);

        double total = 0;

        for (OrderItem item : order.getItems()) {

            Product product = productRepo.findById(item.getProduct().getId())
                    .orElseThrow(() -> new RuntimeException("Product not found"));

            item.setProduct(product);

            total += product.getPrice() * item.getQuantity();
        }

        order.setTotalAmount(total);

        return orderRepo.save(order);
    }

    // public Order updateOrder(Long id, OrderRequest request) {

    //     Order existingOrder = orderRepo.findById(id)
    //             .orElseThrow(() -> new RuntimeException("Order not found"));

    //     Customer customer = customerRepo.findById(request.getCustomerId())
    //             .orElseThrow(() -> new RuntimeException("Customer not found"));

    //     existingOrder.setCustomer(customer);
        
    //     double total = 0;
    //     List<OrderItem> newItems = new ArrayList<>();
        
    //     for (OrderItemRequest itemReq : request.getItems()) {

    //         Product product = productRepo.findById(itemReq.getProductId())
    //                 .orElseThrow(() -> new RuntimeException("Product not found"));

    //         OrderItem item = new OrderItem();
    //         item.setProduct(product);
    //         item.setQuantity(itemReq.getQuantity());
    //         item.setOrder(existingOrder);

    //         total += product.getPrice() * itemReq.getQuantity();

    //         newItems.add(item);
    //     }

    //     existingOrder.setItems(newItems);
    //     existingOrder.setTotalAmount(total);

    //     return orderRepo.save(existingOrder);
    // }

    public Order createOrderFromDTO(OrderRequest request) {

        Customer customer = customerRepo.findById(request.getCustomerId())
                .orElseThrow(() -> new RuntimeException("Customer not found"));

        Order order = new Order();
        order.setCustomer(customer);

        double total = 0;
        List<OrderItem> orderItems = new ArrayList<>();

        for (OrderItemRequest itemReq : request.getItems()) {

            Product product = productRepo.findById(itemReq.getProductId())
                    .orElseThrow(() -> new RuntimeException("Product not found"));

            OrderItem item = new OrderItem();
            item.setProduct(product);
            item.setQuantity(itemReq.getQuantity());
            item.setOrder(order);

            total += product.getPrice() * itemReq.getQuantity();

            orderItems.add(item);
        }

        order.setItems(orderItems);
        order.setTotalAmount(total);

        return orderRepo.save(order);
    }

    public List<Order> getAll() {
        return orderRepo.findAll();
    }

    public Order getById(Long id) {
        return orderRepo.findById(id)
                .orElseThrow(() -> new RuntimeException("Order not found"));
    }

    public void delete(Long id) {
        orderRepo.deleteById(id);
    }
}
