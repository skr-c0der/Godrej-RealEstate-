import React from 'react';

export interface NavLink {
  label: string;
  href: string;
}

export interface Amenity {
  icon: React.ReactNode;
  title: string;
}

export interface FloorPlan {
  type: string;
  size: string;
  price: string;
}

export enum ChatRole {
  USER = 'user',
  MODEL = 'model'
}

export interface ChatMessage {
  role: ChatRole;
  text: string;
}