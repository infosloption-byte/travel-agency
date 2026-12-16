/** @jsx atlasElement */
import React from "react";import {atlasElement} from "./i18n.js";
export function RoomLineDetails({line}){return line.roomId?<div className="room-line-details"><small>{line.roomName||line.roomId} · {line.rooms} rooms · {line.mealName||line.mealId}</small><small>{line.adults} adults · {line.children} children · {line.nights} nights</small></div>:null}
