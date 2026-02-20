"use client";
import { aboutData } from "@/data/aboutData";

export default function AboutSection() {
    return (
        <section className="about-section">
            <div className="container">
                <div className="row align-items-center">

                    <div className="col-lg-6 col-md-12 image-column">
                        <div className="image-box">
                            <span className="icon-shapes"></span>
                            <figure className="image">
                                <img src={aboutData.image} alt="venue" />
                            </figure>
                        </div>
                    </div>
                    {/* Content Column */}
                    <div className="col-lg-6 col-md-12 content-column">
                        <div className="inner-column">
                            <div className="sec-title">
                                <h2>{aboutData.title}</h2>

                                <h5>{aboutData.venue}</h5>

                                <h5 className="address">
                                    {aboutData.address.map((line, index) => (
                                        <span key={index}>
                                            {line}
                                            <br />
                                        </span>
                                    ))}
                                </h5>

                                <div className="text">
                                    {aboutData.description}
                                </div>

                                <p className="reach-title">
                                    <strong>{aboutData.reachTitle}</strong>
                                </p>

                                <div className="text">
                                    {aboutData.reachText}
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Image Column */}


                </div>
            </div>
        </section>
    );
}
