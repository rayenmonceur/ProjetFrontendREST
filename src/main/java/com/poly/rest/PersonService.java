package com.poly.rest;

import java.util.List;
import javax.ws.rs.core.Response;

public interface PersonService {
    Response addPerson(Person p);
    Response deletePerson(int id);
    Response updatePerson(Person p);
    Person getPerson(int id);
    List<Person> getAllPersons();
    List<Person> getPersonByName(String name);
}