import "./ViewAssetTypePage.css";
import "../../../Atoms/AssetPopup/AssetPopup.css";
import React, { useState } from 'react';
import Navbar from "../../../Atoms/Navbar/Navbar";
import { useParams } from "react-router";
import { ResponsivePie } from "@nivo/pie";
import { useSelector } from "react-redux";
import AssetPopup from '../../../Atoms/AssetPopup/AssetPopup';
import { Navigate } from "react-router";
import { Link } from "react-router";
import { selectUserAssets } from "../../../reducers/assets";


const ViewAssetTypePage = () => {
   const params = useParams()["assetType"];
   const userAssets = useSelector(selectUserAssets);
   const [popupData, setPopupData] = useState(null);
   const isAuthenticated = useSelector(state => state.auth.isAuthenticated);

   if(!isAuthenticated) return <Navigate to="/"/>


   // Slices are keyed by each asset's unique id but labelled with its name.
   const assets = (userAssets[params] ?? []).map(asset => ({ ...asset, label: asset.name }));

   return (
     <div className="page loginPage">
       <Navbar active="View" />

       {popupData && <AssetPopup data={popupData} onClose={() => setPopupData(null)} />}
       <Link to="/view">Go Back</Link>

       {/* nivo sizes the chart from its parent, so give it a full-size box. */}
       <div style={{ width: "100%", height: "100%" }}>
          <ResponsivePie
            data={assets}
            sortByValue={true}
            innerRadius={0.5}
            // Maybe change value of padAngle?
            padAngle={0.7}
            activeOuterRadiusOffset={8}
            borderWidth={1.5}
            borderColor={{
              from: "color",
              modifiers: [["darker", 0.2]],
            }}
            arcLinkLabel="label"
            tooltip={({ datum }) => (
               <div style={{ background: "white", padding: "6px 9px", borderRadius: 2, boxShadow: "0 1px 2px rgba(0, 0, 0, 0.25)" }}>
                  <strong>{datum.label}</strong>: {datum.formattedValue}
               </div>
            )}
            arcLinkLabelsSkipAngle={10}
            arcLinkLabelsTextColor="#333333"
            arcLinkLabelsThickness={2}
            arcLinkLabelsColor={{ from: "color" }}
            arcLabelsSkipAngle={10}
            arcLabelsTextColor={{
              from: "color",
              modifiers: [["darker", 2]],
            }}
            defs={[
              {
                id: "dots",
                type: "patternDots",
                background: "inherit",
                color: "rgba(255, 255, 255, 0.3)",
                size: 4,
                padding: 1,
                stagger: true,
              },
              {
                id: "lines",
                type: "patternLines",
                background: "inherit",
                color: "rgba(255, 255, 255, 0.3)",
                rotation: -45,
                lineWidth: 6,
                spacing: 10,
              },
            ]}
            onClick={(e) => setPopupData(e)}
            margin={{ top: 110, right: 70, bottom: 70, left: 70 }} // Adjust margins
          />
       </div>
     </div>
   );
}

export default ViewAssetTypePage;