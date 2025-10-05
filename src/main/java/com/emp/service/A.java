package com.emp.service;

import java.util.HashMap;
import java.util.Map;

public class A {
   public static class Anagram{
       public static void main(String[] args) {
        String str1="listen";
        String str2="silent";
        if(str1.length() != str2.length()){
            System.out.println("Not Anagram");
        }
           Map<Character,Integer>map=new HashMap<>();
        Map<Character,Integer>map2=new HashMap<>();
        for(char c:str1.toCharArray()){
            map.put(c, map.getOrDefault(c, 0)+1);
        }
        for(char c:str2.toCharArray()){
            map2.put(c, map2.getOrDefault(c, 0)+1);
        }
        if(map.equals(map2)){
            System.out.println("Anagram");
        }
       }
   }
}
