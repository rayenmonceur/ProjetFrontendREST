package com.poly.rest;

import java.util.List;
import javax.persistence.*;
import javax.ws.rs.core.Response;

public class PersonServiceImpl implements PersonService {
    private EntityManagerFactory emf = Persistence.createEntityManagerFactory("persistence");
    private EntityManager em = emf.createEntityManager();

    @Override
    public Response addPerson(Person p) {
        em.getTransaction().begin();
        em.persist(p);
        em.getTransaction().commit();
        return Response.status(Response.Status.CREATED).entity(p).build();
    }

    @Override
    public Response deletePerson(int id) {
        Person p = em.find(Person.class, id);
        if (p == null) return Response.status(Response.Status.NOT_FOUND).build();
        em.getTransaction().begin();
        em.remove(p);
        em.getTransaction().commit();
        return Response.status(Response.Status.OK).build();
    }

    @Override
    public Response updatePerson(Person p) {
        em.getTransaction().begin();
        em.merge(p);
        em.getTransaction().commit();
        return Response.status(Response.Status.OK).entity(p).build();
    }

    @Override
    public Person getPerson(int id) {
        return em.find(Person.class, id);
    }

    @Override
    public List<Person> getAllPersons() {
        return em.createQuery("SELECT p FROM Person p", Person.class).getResultList();
    }

    @Override
    public List<Person> getPersonByName(String name) {
        return em.createQuery("SELECT p FROM Person p WHERE p.name LIKE :name", Person.class)
                .setParameter("name", "%" + name + "%")
                .getResultList();
    }
}