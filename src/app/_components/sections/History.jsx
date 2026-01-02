'use client';

import Data from "@data/sections/history.json";
import Popup from 'reactjs-popup';
import ImageView from "@components/ImageView";
import Link from "next/link";

const HistorySection = ( { paddingTop = 0, showAll = false } ) => {
    // Limit items to 2 if showAll is false (homepage), show all if true (history page)
    const educationItems = showAll ? Data.col1.items : Data.col1.items.slice(0, 2);
    const workItems = showAll ? Data.col2.items : Data.col2.items.slice(0, 2);
    const showEducationLoadMore = !showAll && Data.col1.items.length > 2;
    const showWorkLoadMore = !showAll && Data.col2.items.length > 2;
    return (
        <>
            {/* container */}
            <div className="container-fluid">

            {/* row */}
            <div className={paddingTop ? "row p-30-0" : "row"}>

                {/* col */}
                <div className="col-lg-6">

                    {/* section title */}
                    <div className="art-section-title">
                        {/* title frame */}
                        <div className="art-title-frame">
                            {/* title */}
                            <h4 dangerouslySetInnerHTML={{__html : Data.col1.title}} />
                        </div>
                        {/* title frame end */}
                    </div>
                    {/* section title end */}

                    {/* timeline */}
                    <div className="art-timeline art-gallery" id="history">
                        {educationItems.map((item, key) => (
                        <div className="art-timeline-item" key={`education-item-${key}`}>
                            <div className="art-timeline-mark-light"></div>
                            <div className="art-timeline-mark"></div>

                            <div className="art-a art-timeline-content">
                                <div className="art-card-header">
                                    <div className="art-left-side">
                                        <h5>{item.title}</h5>
                                        <div className="art-el-suptitle mb-15">{item.subtitle}</div>
                                    </div>
                                    <div className="art-right-side">
                                        <span className="art-date">{item.date}</span>
                                    </div>
                                </div>
                                <p>{item.text}</p>
                                {item.button &&
                                <a data-fancybox="diplome" data-no-swup href={item.button.link} className="art-link art-color-link art-w-chevron">{item.button.label}</a>
                                }
                            </div>
                        </div>
                        ))}
                    </div>
                    {/* timeline end */}

                    {/* Load More Button for Education */}
                    {showEducationLoadMore && (
                        <div className="mt-30 text-center">
                            <Link href="/history" className="art-btn art-btn-md">
                                <span>Load More Education</span>
                            </Link>
                        </div>
                    )}

                </div>
                <div className="col-lg-6">

                    {/* section title */}
                    <div className="art-section-title">
                        {/* title frame */}
                        <div className="art-title-frame">
                            {/* title */}
                            <h4 dangerouslySetInnerHTML={{__html : Data.col2.title}} />
                        </div>
                        {/* title frame end */}
                    </div>
                    {/* section title end */}

                    {/* timeline */}
                    <div className="art-timeline">
                        {workItems.map((item, key) => (
                        <div className="art-timeline-item" key={`works-item-${key}`}>
                            <div className="art-timeline-mark-light"></div>
                            <div className="art-timeline-mark"></div>


                            <div className="art-a art-timeline-content">
                                <div className="art-card-header">
                                    <div className="art-left-side">
                                        <h5>{item.title}</h5>
                                        <div className="art-el-suptitle mb-15">{item.subtitle}</div>
                                    </div>
                                    <div className="art-right-side">
                                        <span className="art-date">{item.date}</span>
                                    </div>
                                </div>
                                <p>{item.text}</p>
                                {(() => {
                                    if ( item.button ) {
                                        switch ( item.button.type ) {
                                            case "modal" : return (
                                                <Popup trigger={<a className="art-link art-color-link art-w-chevron">{item.button.label}</a>} position="bottom center">
                                                    {/* testimonial */}
                                                    <div className="art-a art-testimonial">
                                                        {/* testimonial body */}
                                                        <div className="testimonial-body">
                                                            {/* photo */}
                                                            <img className="art-testimonial-face" src="/img/testimonials/face-3.jpg" alt="face" />
                                                            {/* name */}
                                                            <h5>Paul Trueman</h5>
                                                            <div className="art-el-suptitle mb-15">Template author</div>
                                                            {/* text */}
                                                            <div className="mb-15">Working with Artur has been a pleasure. Better yet - I alerted them of a minor issue before going to sleep. The issue was fixed the next morning. I couldn't ask for better support. Thank you Artur!
                                                            This is easily a 5 star freelancer.</div>
                                                        </div>
                                                        {/* testimonial body end */}
                                                        {/* testimonial footer */}
                                                        <div className="art-testimonial-footer">
                                                            <div className="art-left-side">
                                                            {/* star rate */}
                                                            <ul className="art-star-rate">
                                                                <li><i className="fas fa-star"></i></li>
                                                                <li><i className="fas fa-star"></i></li>
                                                                <li><i className="fas fa-star"></i></li>
                                                                <li><i className="fas fa-star"></i></li>
                                                                <li><i className="fas fa-star"></i></li>
                                                            </ul>
                                                            {/* star rate end */}
                                                            </div>
                                                            <div className="art-right-side">

                                                            </div>
                                                        </div>
                                                        {/* testimonial footer end */}
                                                    </div>
                                                    {/* testimonial end */}
                                                </Popup>
                                            );
                                            case "link" : return (
                                                <a className="art-link art-color-link art-w-chevron" href={item.button.link} target="_blank">{item.button.label}</a>
                                            );
                                        }
                                    }
                                })()}
                            </div>

                        </div>
                        ))}
                    </div>
                    {/* timeline end */}

                    {/* Load More Button for Work History */}
                    {showWorkLoadMore && (
                        <div className="mt-30 text-center">
                            <Link href="/history" className="art-btn art-btn-md">
                                <span>Load More Work History</span>
                            </Link>
                        </div>
                    )}

                </div>
                {/* col end */}

            </div>
            {/* row end */}

            <ImageView />

            </div>
            {/* container end */}
        </>
    );
};
export default HistorySection;